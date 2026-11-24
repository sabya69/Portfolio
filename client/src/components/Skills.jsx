import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';

const PALETTE = ['#5271ff', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ff6b6b'];

/* ------------------------------------------------------------------ */
/*  Interactive globe (canvas, no dependencies)                        */
/* ------------------------------------------------------------------ */
function ToolsGlobe({ nodes, hovered, onHover }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const hoveredRef = useRef(hovered);
  const onHoverRef = useRef(onHover);

  useEffect(() => { hoveredRef.current = hovered; }, [hovered]);
  useEffect(() => { onHoverRef.current = onHover; }, [onHover]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas || nodes.length === 0) return undefined;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const IDLE_SPIN = reduceMotion ? 0 : 0.0032;

    /* ---------- geometry ---------- */
    const golden = Math.PI * (3 - Math.sqrt(5));
    const fib = (i, n) => {
      const y = 1 - (i / (n - 1 || 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const t = golden * i;
      return { x: Math.cos(t) * r, y, z: Math.sin(t) * r };
    };

    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

    const items = nodes.map((n, i) => ({
      ...n,
      ...fib(i + 0.5, nodes.length + 1),
      phase: rand() * Math.PI * 2
    }));

    const dust = Array.from({ length: 260 }, (_, i) => ({
      ...fib(i, 260),
      s: 0.6 + rand() * 1.4,
      tw: rand() * Math.PI * 2,
      c: PALETTE[Math.floor(rand() * PALETTE.length)]
    }));

    // Constellation links: each tool to its 2 nearest neighbours
    const links = [];
    items.forEach((a, i) => {
      items
        .map((b, j) => ({ j, d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2 }))
        .filter((o) => o.j !== i)
        .sort((p, q) => p.d - q.d)
        .slice(0, 2)
        .forEach((o) => {
          if (!links.some(([x, y]) => (x === i && y === o.j) || (x === o.j && y === i))) links.push([i, o.j]);
        });
    });

    /* ---------- state ---------- */
    let W = 0, H = 0, R = 0, dpr = 1;
    let yaw = 0.4, pitch = -0.18;
    let vYaw = IDLE_SPIN, vPitch = 0;
    let dragging = false, lastX = 0, lastY = 0, lastT = 0;
    let pointer = null;
    let hitBoxes = [];
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let hoverName = null;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = wrap.clientWidth;
      H = W;
      R = W * 0.36;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(wrap);

    const project = (p) => {
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x1 = p.x * cy + p.z * sy;
      const z1 = -p.x * sy + p.z * cy;
      const y2 = p.y * cp - z1 * sp;
      const z2 = p.y * sp + z1 * cp;
      const persp = 1 / (1 - z2 * 0.22);
      return { x: W / 2 + x1 * R * persp, y: H / 2 + y2 * R * persp, z: z2, s: persp };
    };

    // yaw / pitch that bring a point to the front-centre of the globe
    const rotationFor = (p) => ({
      yaw: Math.atan2(-p.x, p.z),
      pitch: Math.max(-0.9, Math.min(0.9, Math.atan2(p.y, Math.hypot(p.x, p.z))))
    });

    const norm = (a) => {
      while (a > Math.PI) a -= Math.PI * 2;
      while (a < -Math.PI) a += Math.PI * 2;
      return a;
    };

    const roundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    const arcLine = (pts, stroke) => {
      ctx.beginPath();
      let started = false;
      for (const p of pts) {
        if (p.z < -0.02) { started = false; continue; }
        if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = stroke;
      ctx.stroke();
    };

    /* ---------- render loop ---------- */
    const draw = (now) => {
      raf = requestAnimationFrame(draw);
      if (!visible) { last = now; return; }
      const dt = Math.min(50, now - last) / 16.67;
      last = now;

      // chip hover -> ease globe so that tool faces the viewer
      const external = hoveredRef.current;
      if (!dragging) {
        const target = external ? items.find((n) => n.name === external) : null;
        if (target) {
          const f = rotationFor(target);
          const k = 1 - Math.pow(0.92, dt);
          yaw += norm(f.yaw - yaw) * k;
          pitch += (f.pitch - pitch) * k;
          vYaw = 0; vPitch = 0;
        } else {
          yaw += vYaw * dt;
          pitch += vPitch * dt;
          vPitch *= Math.pow(0.95, dt);
          pitch += (-0.18 - pitch) * 0.012 * dt;
          vYaw += (IDLE_SPIN - vYaw) * 0.02 * dt;
        }
      }
      pitch = Math.max(-1.1, Math.min(1.1, pitch));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2;

      // ambient glow
      let g = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.36);
      g.addColorStop(0, 'rgba(82, 113, 255, 0.16)');
      g.addColorStop(0.55, 'rgba(139, 92, 246, 0.06)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // sphere body
      g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R * 1.02);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
      g.addColorStop(0.5, 'rgba(222, 230, 255, 0.92)');
      g.addColorStop(1, 'rgba(170, 187, 252, 0.88)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // atmosphere rim
      g = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R * 1.08);
      g.addColorStop(0, 'rgba(82, 113, 255, 0)');
      g.addColorStop(0.72, 'rgba(82, 113, 255, 0.22)');
      g.addColorStop(0.9, 'rgba(139, 92, 246, 0.16)');
      g.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.08, 0, Math.PI * 2);
      ctx.fill();

      // graticule
      ctx.lineWidth = 0.6;
      for (let lat = -60; lat <= 60; lat += 30) {
        const la = (lat * Math.PI) / 180;
        const pts = [];
        for (let a = 0; a <= 64; a++) {
          const t = (a / 64) * Math.PI * 2;
          pts.push(project({ x: Math.cos(la) * Math.cos(t), y: Math.sin(la), z: Math.cos(la) * Math.sin(t) }));
        }
        arcLine(pts, 'rgba(82, 113, 255, 0.20)');
      }
      for (let lon = 0; lon < 180; lon += 30) {
        const lo = (lon * Math.PI) / 180;
        const pts = [];
        for (let a = 0; a <= 64; a++) {
          const t = (a / 64) * Math.PI * 2;
          pts.push(project({ x: Math.cos(t) * Math.cos(lo), y: Math.sin(t), z: Math.cos(t) * Math.sin(lo) }));
        }
        arcLine(pts, 'rgba(82, 113, 255, 0.15)');
      }

      // dust
      const t = now / 1000;
      for (const d of dust) {
        const p = project(d);
        const depth = (p.z + 1) / 2;
        const tw = 0.65 + 0.35 * Math.sin(t * 1.6 + d.tw);
        ctx.globalAlpha = (0.15 + depth * 0.75) * tw;
        ctx.fillStyle = d.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, d.s * p.s * (0.6 + depth * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const proj = items.map((n) => ({ n, p: project(n) }));
      const active = external || hoverName;

      // constellation links
      for (const [i, j] of links) {
        const a = proj[i].p, b = proj[j].p;
        const z = (a.z + b.z) / 2;
        if (z < -0.35) continue;
        const hot = active && (items[i].name === active || items[j].name === active);
        ctx.strokeStyle = hot ? items[i].color : 'rgb(82, 113, 255)';
        ctx.globalAlpha = hot ? 0.85 : Math.max(0, 0.05 + (z + 0.35) * 0.28);
        ctx.lineWidth = hot ? 1.4 : 0.8;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // labels, back to front
      proj.sort((a, b) => a.p.z - b.p.z);
      hitBoxes = [];
      const fontBase = Math.max(11, Math.min(15, W * 0.027));
      for (const { n, p } of proj) {
        const front = p.z > -0.05;
        const depth = Math.max(0, Math.min(1, (p.z + 1) / 2));
        const isHover = active === n.name;
        const bob = Math.sin(t * 1.2 + n.phase) * 1.2;
        const fs = fontBase * (0.78 + depth * 0.32) * (isHover ? 1.12 : 1);
        ctx.font = `600 ${fs}px Outfit, system-ui, sans-serif`;
        const tw = ctx.measureText(n.name).width;
        const padX = fs * 0.85, h = fs * 2.0, w = tw + padX * 2 + fs * 0.3;
        const x = p.x - w / 2, y = p.y - h / 2 + bob;
        const alpha = isHover ? 1 : front ? 0.4 + depth * 0.6 : 0.25 + depth * 0.3;

        ctx.save();
        ctx.globalAlpha = alpha;
        if (front || isHover) {
          ctx.shadowColor = isHover ? n.color : 'rgba(82, 113, 255, 0.28)';
          ctx.shadowBlur = isHover ? 20 : 12;
          ctx.shadowOffsetY = isHover ? 0 : 4;
        }
        roundRect(x, y, w, h, h / 2);
        ctx.fillStyle = isHover ? '#ffffff' : front ? 'rgba(255, 255, 255, 0.97)' : 'rgba(255, 255, 255, 0.55)';
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.lineWidth = isHover ? 1.4 : 1;
        ctx.strokeStyle = isHover ? n.color : front ? 'rgba(82, 113, 255, 0.22)' : 'rgba(82, 113, 255, 0.12)';
        ctx.stroke();

        if (front) {
          ctx.fillStyle = n.color;
          ctx.beginPath();
          ctx.arc(x + padX * 0.6, p.y + bob, fs * 0.17, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = front ? '#182135' : 'rgba(80, 96, 150, 0.85)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(n.name, p.x + (front ? fs * 0.3 : 0), p.y + bob + 0.5);
        ctx.restore();

        if (front) hitBoxes.push({ name: n.name, x, y, w, h });
      }

      // pointer hover on globe (only when not driven by a chip)
      if (!external) {
        let found = null;
        if (pointer && !dragging) {
          for (let k = hitBoxes.length - 1; k >= 0; k--) {
            const b = hitBoxes[k];
            if (pointer.x >= b.x && pointer.x <= b.x + b.w && pointer.y >= b.y && pointer.y <= b.y + b.h) {
              found = b.name;
              break;
            }
          }
        }
        if (found !== hoverName) {
          hoverName = found;
          canvas.style.cursor = found ? 'pointer' : dragging ? 'grabbing' : 'grab';
          onHoverRef.current(found, 'globe');
        }
      } else if (hoverName) {
        hoverName = null;
      }
    };
    raf = requestAnimationFrame(draw);

    /* ---------- pointer interaction ---------- */
    const local = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const down = (e) => {
      dragging = true;
      lastX = e.clientX; lastY = e.clientY; lastT = performance.now();
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
      vYaw = 0; vPitch = 0;
    };
    const move = (e) => {
      pointer = local(e);
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      const now = performance.now();
      const dts = Math.max(1, now - lastT) / 16.67;
      const k = 0.0075;
      yaw += dx * k;
      pitch += dy * k;
      vYaw = (dx * k) / dts;
      vPitch = (dy * k) / dts;
      lastX = e.clientX; lastY = e.clientY; lastT = now;
    };
    const up = (e) => {
      dragging = false;
      canvas.style.cursor = 'grab';
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) { /* noop */ }
      vYaw = Math.max(-0.12, Math.min(0.12, vYaw));
      vPitch = Math.max(-0.08, Math.min(0.08, vPitch));
    };
    const leave = () => { pointer = null; };

    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('pointerleave', leave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      canvas.removeEventListener('pointerleave', leave);
    };
  }, [nodes]);

  return (
    <div ref={wrapRef} style={{ width: '100%', maxWidth: 560, margin: '0 auto', aspectRatio: '1 / 1' }}>
      <canvas ref={canvasRef} style={{ display: 'block', touchAction: 'pan-y' }} aria-label="Interactive globe of tools" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export default function Skills({ skillCategories }) {
  const [hovered, setHovered] = useState(null);
  const [source, setSource] = useState(null);

  const nodes = useMemo(() => {
    const seen = new Set();
    const out = [];
    (skillCategories || []).forEach((cat, ci) => {
      cat.skills.forEach((s) => {
        if (seen.has(s)) return;
        seen.add(s);
        out.push({ name: s, color: PALETTE[ci % PALETTE.length], category: cat.name });
      });
    });
    return out;
  }, [skillCategories]);

  const handleHover = useCallback((name, from) => {
    setHovered(name);
    setSource(from);
  }, []);

  if (!skillCategories || skillCategories.length === 0) return null;

  // Chips drive the globe; the globe drives the chip highlight.
  const chipDriven = source === 'chip' ? hovered : null;

  return (
    <section
      id="skills"
      style={{
        background:
          'radial-gradient(900px 500px at 15% 20%, rgba(82,113,255,0.10) 0%, rgba(255,255,255,0) 60%), radial-gradient(800px 500px at 95% 95%, rgba(139,92,246,0.08) 0%, rgba(255,255,255,0) 60%), linear-gradient(180deg, #f6f9ff 0%, #ecf1ff 100%)',
        borderTop: '1px solid #e2eaf4',
        borderBottom: '1px solid #e2eaf4'
      }}
    >
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 40 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', letterSpacing: '0.14em', color: 'var(--primary)', fontWeight: 600 }}>
            TOOLS I USE
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', letterSpacing: '0.14em', color: 'var(--text-dim)' }}>
            DRAG THE GLOBE · POINT AT A TOOL
          </span>
        </div>

        <div className="tools-grid">
          <ToolsGlobe nodes={nodes} hovered={chipDriven} onHover={handleHover} />

          <div className="tools-chips">
            {skillCategories.map((cat, ci) => {
              const color = PALETTE[ci % PALETTE.length];
              return (
                <div key={cat.name}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                    <span style={{ width: 9, height: 9, borderRadius: '50%', background: color, boxShadow: `0 0 0 4px ${color}22` }} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-body)', fontWeight: 500 }}>{cat.name}</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    {cat.skills.map((skill) => {
                      const active = hovered === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onMouseEnter={() => handleHover(skill, 'chip')}
                          onMouseLeave={() => handleHover(null, null)}
                          onFocus={() => handleHover(skill, 'chip')}
                          onBlur={() => handleHover(null, null)}
                          style={{
                            background: active ? '#ffffff' : 'rgba(255,255,255,0.8)',
                            border: `1px solid ${active ? color : '#dbe4f5'}`,
                            color: 'var(--text-heading)',
                            padding: '9px 18px',
                            borderRadius: 999,
                            fontSize: '0.95rem',
                            fontWeight: 600,
                            fontFamily: 'var(--font-sans)',
                            cursor: 'pointer',
                            boxShadow: active ? `0 8px 20px ${color}33` : '0 1px 3px rgba(24,33,53,0.05)',
                            transform: active ? 'translateY(-2px)' : 'none',
                            transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)'
                          }}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .tools-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: 48px; align-items: center; }
        .tools-chips { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 36px 32px; }
        @media (max-width: 1100px) { .tools-chips { grid-template-columns: 1fr; } }
        @media (max-width: 860px) { .tools-grid { grid-template-columns: 1fr; gap: 32px; } }
      `}</style>
    </section>
  );
}
