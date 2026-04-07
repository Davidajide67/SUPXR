import { useState, useEffect } from 'react';
import './Sphere.css';

const colors = [
  { main: '#6366f1', glow: '#4338ca' },    // Indigo
  { main: '#ec4899', glow: '#be185d' },    // Pink
  { main: '#10b981', glow: '#047857' },    // Emerald
  { main: '#f59e0b', glow: '#b45309' },    // Amber
  { main: '#3b82f6', glow: '#1d4ed8' },    // Blue
  { main: '#8b5cf6', glow: '#5b21b6' },    // Violet
  { main: '#ef4444', glow: '#991b1b' },    // Red
  { main: '#14b8a6', glow: '#0f766e' },    // Teal
];

export default function InteractiveSphere() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [colorIndex, setColorIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [clickPulse, setClickPulse] = useState(0);

  const currentColor = colors[colorIndex];

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientY / window.innerHeight - 0.5) * 40;
      const y = (e.clientX / window.innerWidth - 0.5) * 40;
      setRotation({ x: -x, y: y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleClick = () => {
    setColorIndex((prev) => (prev + 1) % colors.length);
    setClickPulse((prev) => prev + 1);
    
    // Reset pulse animation
    setTimeout(() => setClickPulse((prev) => prev), 300);
  };

  return (
    <div className="scene">
      <div className="sphere-wrapper">
        <div
          className={`sphere ${isHovered ? 'hovered' : ''} ${clickPulse ? 'pulse' : ''}`}
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            background: `radial-gradient(circle at 30% 30%, ${currentColor.main}, ${currentColor.glow})`,
            boxShadow: `
              inset -20px -20px 60px rgba(0,0,0,0.5),
              inset 20px 20px 60px rgba(255,255,255,0.2),
              0 0 60px ${currentColor.glow},
              0 0 100px ${currentColor.glow}40
            `,
          }}
        >
          {/* Wireframe rings for 3D effect */}
          <div className="ring ring-1" style={{ borderColor: `${currentColor.main}60` }} />
          <div className="ring ring-2" style={{ borderColor: `${currentColor.main}40` }} />
          <div className="ring ring-3" style={{ borderColor: `${currentColor.main}30` }} />
          <div className="ring ring-4" style={{ borderColor: `${currentColor.main}50` }} />
          <div className="ring ring-5" style={{ borderColor: `${currentColor.main}35` }} />
          
          {/* Highlight for 3D depth */}
          <div className="highlight" />
        </div>
        
        <div className="hint">Click the sphere to change color</div>
        <div 
          className="color-indicator" 
          style={{ 
            background: currentColor.main,
            boxShadow: `0 0 15px ${currentColor.glow}`
          }} 
        />
      </div>
    </div>
  );
}