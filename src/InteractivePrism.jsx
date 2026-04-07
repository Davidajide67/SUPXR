import { useState, useEffect } from 'react';
import './Prism.css';

const colors = [
  { main: '#6366f1', glow: '#4338ca' },
  { main: '#ec4899', glow: '#be185d' },
  { main: '#10b981', glow: '#047857' },
  { main: '#f59e0b', glow: '#b45309' },
  { main: '#3b82f6', glow: '#1d4ed8' },
  { main: '#8b5cf6', glow: '#5b21b6' },
  { main: '#ef4444', glow: '#991b1b' },
  { main: '#14b8a6', glow: '#0f766e' },
];

export default function InteractivePrism() {
  const [rotateX, setRotateX] = useState(-20);
  const [rotateY, setRotateY] = useState(30);
  const [colorIndex, setColorIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const color = colors[colorIndex];

  useEffect(() => {
    const onMove = (e) => {
      const x = (e.clientY / window.innerHeight - 0.5) * 60;
      const y = (e.clientX / window.innerWidth - 0.5) * 60;
      setRotateX(-20 - x);
      setRotateY(30 + y);
    };

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const click = () => setColorIndex((i) => (i + 1) % colors.length);

  return (
    <div className="scene">
      <div
        className={`prism ${hovered ? 'float' : ''}`}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          '--main': color.main,
          '--glow': color.glow,
        }}
        onClick={click}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="face top" />
        <div className="face bottom" />
        <div className="face side s1" />
        <div className="face side s2" />
        <div className="face side s3" />
      </div>

      <div className="glow" style={{ background: color.glow }} />
      <p className="hint">Click to change color</p>
    </div>
  );
}