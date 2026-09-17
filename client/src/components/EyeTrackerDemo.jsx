import React, { useState, useEffect, useRef } from 'react';
import { Eye, Zap } from 'lucide-react';

export default function EyeTrackerDemo() {
  const canvasRef = useRef(null);
  const [typedText, setTypedText] = useState('SABYA');
  const [gazePos, setGazePos] = useState({ x: 200, y: 110 });
  const [earMetric, setEarMetric] = useState(0.32);
  const [isBlinking, setIsBlinking] = useState(false);

  const keys = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M', 'SPACE', 'CLEAR']
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Light background grid
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle grid lines
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Render Facial Landmark Rings
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 1.5;
      
      // Left Eye
      ctx.beginPath();
      ctx.ellipse(80, 55, 22, 14, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Right Eye
      ctx.beginPath();
      ctx.ellipse(160, 55, 22, 14, 0, 0, Math.PI * 2);
      ctx.stroke();

      const pupilOffsetX = (gazePos.x - canvas.width / 2) * 0.03;
      const pupilOffsetY = (gazePos.y - canvas.height / 2) * 0.03;

      ctx.fillStyle = isBlinking ? '#e11d48' : '#2563eb';
      ctx.beginPath();
      ctx.arc(80 + pupilOffsetX, 55 + pupilOffsetY, isBlinking ? 2 : 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(160 + pupilOffsetX, 55 + pupilOffsetY, isBlinking ? 2 : 5, 0, Math.PI * 2);
      ctx.fill();

      // EAR Text
      ctx.font = '11px "Fira Code", monospace';
      ctx.fillStyle = isBlinking ? '#e11d48' : '#0f172a';
      ctx.fillText(`EAR Metric: ${earMetric.toFixed(2)} ${isBlinking ? '[BLINK CLICK]' : '[GAZE OPEN]'}`, 15, 98);

      // Gaze Crosshair Cursor
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(gazePos.x, gazePos.y, 14, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(gazePos.x - 20, gazePos.y);
      ctx.lineTo(gazePos.x + 20, gazePos.y);
      ctx.moveTo(gazePos.x, gazePos.y - 20);
      ctx.lineTo(gazePos.x, gazePos.y + 20);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [gazePos, earMetric, isBlinking]);

  const handleMouseMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGazePos({ x, y });
  };

  const triggerBlink = () => {
    setIsBlinking(true);
    setEarMetric(0.12);
    setTimeout(() => {
      setIsBlinking(false);
      setEarMetric(0.34);
    }, 250);
  };

  const handleKeyPress = (char) => {
    triggerBlink();
    if (char === 'SPACE') setTypedText((prev) => prev + ' ');
    else if (char === 'CLEAR') setTypedText('');
    else setTypedText((prev) => prev + char);
  };

  return (
    <div className="card" style={{ padding: '20px', marginTop: '16px', background: '#ffffff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Eye size={18} color="var(--primary)" />
          <h4 style={{ color: '#0f172a', fontSize: '1rem', fontWeight: '700' }}>
            MediaPipe Gaze & Virtual Keyboard Simulator
          </h4>
        </div>

        <button
          onClick={triggerBlink}
          className="pill-tag"
          style={{ cursor: 'pointer', background: isBlinking ? '#ffe4e6' : '#eff6ff', color: isBlinking ? '#e11d48' : '#2563eb', borderColor: 'transparent' }}
        >
          <Zap size={13} /> Simulate Blink Click
        </button>
      </div>

      <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '16px' }}>
        Hover mouse across canvas grid to simulate eye-tracking coordinates mapped to virtual keystroke clicks.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        <div>
          <canvas
            ref={canvasRef}
            width={380}
            height={200}
            onMouseMove={handleMouseMove}
            style={{
              width: '100%',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid #cbd5e1',
              cursor: 'crosshair'
            }}
          />
        </div>

        <div style={{ background: '#f8fafc', padding: '14px', borderRadius: 'var(--radius-sm)', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: '600', color: '#64748b', marginBottom: '6px' }}>
            ACCESSIBLE KEYBOARD OUTPUT:
          </div>
          
          <div style={{
            background: '#ffffff',
            border: '1px solid #2563eb',
            padding: '8px 12px',
            borderRadius: '6px',
            minHeight: '40px',
            fontFamily: 'var(--font-mono)',
            fontSize: '1rem',
            color: '#0f172a',
            display: 'flex',
            alignItems: 'center',
            marginBottom: '12px'
          }}>
            {typedText}<span className="pulse-status" style={{ marginLeft: '4px', width: '6px', height: '14px', borderRadius: '2px' }}></span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {keys.map((row, rIdx) => (
              <div key={rIdx} style={{ display: 'flex', justifyContent: 'center', gap: '3px' }}>
                {row.map((k) => (
                  <button
                    key={k}
                    onClick={() => handleKeyPress(k)}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      color: '#0f172a',
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                      padding: k.length > 1 ? '5px 8px' : '5px 7px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#eff6ff'}
                    onMouseLeave={(e) => e.target.style.background = '#ffffff'}
                  >
                    {k}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
