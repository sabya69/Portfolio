import React, { useState, useEffect } from 'react';
import { Camera, Play, Pause, Cpu } from 'lucide-react';

export default function DroneDetectionDemo() {
  const [isDetecting, setIsDetecting] = useState(true);
  const [fps, setFps] = useState(34.6);
  const [latency, setLatency] = useState(28);
  const [drones, setDrones] = useState([
    { id: 1, x: 100, y: 40, vx: 1.2, vy: 0.8, confidence: 0.94 },
    { id: 2, x: 250, y: 90, vx: -0.9, vy: 0.5, confidence: 0.89 }
  ]);

  useEffect(() => {
    if (!isDetecting) return;
    const interval = setInterval(() => {
      setDrones((prevDrones) =>
        prevDrones.map((d) => {
          let newX = d.x + d.vx;
          let newY = d.y + d.vy;
          let newVx = d.vx;
          let newVy = d.vy;

          if (newX < 20 || newX > 360) newVx = -d.vx;
          if (newY < 20 || newY > 150) newVy = -d.vy;

          return {
            ...d,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
            confidence: Math.min(0.98, Math.max(0.85, d.confidence + (Math.random() * 0.04 - 0.02)))
          };
        })
      );

      setFps((prev) => parseFloat((34 + Math.random() * 2).toFixed(1)));
      setLatency((prev) => Math.floor(27 + Math.random() * 4));
    }, 50);

    return () => clearInterval(interval);
  }, [isDetecting]);

  const addTarget = () => {
    if (drones.length >= 4) return;
    setDrones((prev) => [
      ...prev,
      {
        id: Date.now(),
        x: Math.floor(Math.random() * 260) + 40,
        y: Math.floor(Math.random() * 100) + 30,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        confidence: 0.91
      }
    ]);
  };

  return (
    <div className="card" style={{ padding: '20px', marginTop: '16px', background: '#ffffff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Camera size={18} color="var(--accent-emerald)" />
          <h4 style={{ color: '#0f172a', fontSize: '1rem', fontWeight: '700' }}>
            IIT Guwahati YOLOv8 Raspberry Pi Detection Stream
          </h4>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setIsDetecting(!isDetecting)}
            className="pill-tag"
            style={{ cursor: 'pointer' }}
          >
            {isDetecting ? <Pause size={13} color="var(--accent-emerald)" /> : <Play size={13} color="var(--primary)" />}
            <span>{isDetecting ? 'Pause Stream' : 'Resume'}</span>
          </button>

          <button onClick={addTarget} className="pill-tag" style={{ cursor: 'pointer' }}>
            + Spawn Target
          </button>
        </div>
      </div>

      <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '16px' }}>
        Low-latency deep learning inference feed quantized for edge hardware under resource-constrained Linux.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        
        {/* Stream Viewport */}
        <div style={{
          position: 'relative',
          height: '200px',
          background: '#0f172a',
          borderRadius: 'var(--radius-sm)',
          overflow: 'hidden'
        }}>
          
          <div style={{
            position: 'absolute',
            top: '8px',
            left: '10px',
            right: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.72rem',
            fontFamily: 'var(--font-mono)',
            color: '#10b981',
            zIndex: 10
          }}>
            <span>● RPI4 CAM_01</span>
            <span>TARGETS: {drones.length}</span>
          </div>

          {drones.map((d) => (
            <div
              key={d.id}
              style={{
                position: 'absolute',
                left: `${d.x}px`,
                top: `${d.y}px`,
                width: '50px',
                height: '36px',
                border: '1.5px solid #10b981',
                boxShadow: '0 0 6px rgba(16, 185, 129, 0.4)',
                padding: '2px'
              }}
            >
              <div style={{
                background: '#10b981',
                color: '#0f172a',
                fontSize: '0.62rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: '700',
                padding: '1px 3px',
                marginTop: '-15px',
                width: 'fit-content'
              }}>
                Drone {(d.confidence * 100).toFixed(0)}%
              </div>
            </div>
          ))}

        </div>

        {/* Telemetry Dashboard */}
        <div style={{ background: '#f8fafc', padding: '14px', borderRadius: 'var(--radius-sm)', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: '600', color: '#64748b', marginBottom: '10px', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Cpu size={14} /> RASPBERRY PI 4 TELEMETRY:
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <div style={{ background: '#ffffff', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Inference Speed</div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0f172a', fontFamily: 'var(--font-mono)' }}>
                {fps} <span style={{ fontSize: '0.72rem' }}>FPS</span>
              </div>
            </div>

            <div style={{ background: '#ffffff', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Latency</div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)' }}>
                {latency} <span style={{ fontSize: '0.72rem' }}>ms</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
