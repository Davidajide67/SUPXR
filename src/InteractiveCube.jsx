import { useState, useEffect } from 'react';
import './Cube.css';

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

export default function InteractiveCube() {
  const [rotation, setRotation] = useState({ x: -15, y: 25 });
  const [colorIndex, setColorIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [clickSpin, setClickSpin] = useState(0);

  const currentColor = colors[colorIndex];

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientY / window.innerHeight - 0.5) * 60;
      const y = (e.clientX / window.innerWidth - 0.5) * 60;
      setRotation({ x: -x, y: y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleClick = () => {
    setColorIndex((prev) => (prev + 1) % colors.length);
    setClickSpin((prev) => prev + 90);
  };

  const totalRotationY = rotation.y + clickSpin;

  return (
    <div className="scene">
      <div className="cube-wrapper">
        <div
          className={`cube ${isHovered ? 'hovered' : ''}`}
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${totalRotationY}deg)`,
          }}
        >
          <div 
            className="face front" 
            style={{ 
              background: `linear-gradient(135deg, ${currentColor.main} 0%, ${currentColor.glow} 100%)`,
              boxShadow: `inset 0 0 30px rgba(255, 255, 255, 0.1), 0 0 20px ${currentColor.glow}`
            }}
          >
            FRONT
          </div>
          <div 
            className="face back" 
            style={{ 
              background: `linear-gradient(135deg, ${currentColor.main} 0%, ${currentColor.glow} 100%)`,
              boxShadow: `inset 0 0 30px rgba(255, 255, 255, 0.1), 0 0 20px ${currentColor.glow}`
            }}
          >
            BACK
          </div>
          <div 
            className="face right" 
            style={{ 
              background: `linear-gradient(135deg, ${currentColor.main} 0%, ${currentColor.glow} 100%)`,
              boxShadow: `inset 0 0 30px rgba(255, 255, 255, 0.1), 0 0 20px ${currentColor.glow}`
            }}
          >
            RIGHT
          </div>
          <div 
            className="face left" 
            style={{ 
              background: `linear-gradient(135deg, ${currentColor.main} 0%, ${currentColor.glow} 100%)`,
              boxShadow: `inset 0 0 30px rgba(255, 255, 255, 0.1), 0 0 20px ${currentColor.glow}`
            }}
          >
            LEFT
          </div>
          <div 
            className="face top" 
            style={{ 
              background: `linear-gradient(135deg, ${currentColor.main} 0%, ${currentColor.glow} 100%)`,
              boxShadow: `inset 0 0 30px rgba(255, 255, 255, 0.1), 0 0 20px ${currentColor.glow}`
            }}
          >
            TOP
          </div>
          <div 
            className="face bottom" 
            style={{ 
              background: `linear-gradient(135deg, ${currentColor.main} 0%, ${currentColor.glow} 100%)`,
              boxShadow: `inset 0 0 30px rgba(255, 255, 255, 0.1), 0 0 20px ${currentColor.glow}`
            }}
          >
            BOTTOM
          </div>
        </div>
        
        <div className="hint">Click the cube to change color</div>
        <div 
          className="color-indicator" 
          style={{ 
            background: currentColor.main,
            boxShadow: `0 0 10px ${currentColor.glow}`
          }} 
        />
      </div>
    </div>
  );
}