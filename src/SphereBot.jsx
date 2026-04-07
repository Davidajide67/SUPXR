import { useState, useEffect, useRef } from 'react';
import './SphereBot.css';

export default function SphereBot() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isShaking, setIsShaking] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const botRef = useRef(null);

  // Track mouse for eye movement
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!botRef.current) return;
      const rect = botRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Calculate angle and distance from center
      const angleX = (e.clientX - centerX) / 15;
      const angleY = (e.clientY - centerY) / 15;
      
      // Limit movement range
      setMousePos({
        x: Math.max(-12, Math.min(12, angleX)),
        y: Math.max(-10, Math.min(10, angleY))
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Random blinking
  useEffect(() => {
    const blink = () => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
      setTimeout(blink, 2000 + Math.random() * 4000);
    };
    const timer = setTimeout(blink, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    if (isShaking) return;
    setIsShaking(true);
    setIsHappy(true);
    
    setTimeout(() => {
      setIsShaking(false);
      setIsHappy(false);
    }, 600);
  };

  return (
    <div className="scene">
      <div 
        ref={botRef}
        className={`bot ${isShaking ? 'shake' : ''}`}
        onClick={handleClick}
      >
        {/* Main sphere head */}
        <div className="head">
          {/* Top panel detail */}
          <div className="top-panel" />
          
          {/* Eyebrows */}
          <div className={`eyebrow left ${isHappy ? 'raised' : ''}`} />
          <div className={`eyebrow right ${isHappy ? 'raised' : ''}`} />

          {/* Eyes container */}
          <div className="eyes">
            <div className={`eye-socket left ${isBlinking ? 'blink' : ''}`}>
              <div 
                className="eye-glow"
                style={{
                  transform: `translate(${mousePos.x}px, ${mousePos.y}px)`
                }}
              >
                <div className="pupil" />
                <div className="highlight" />
              </div>
            </div>
            <div className={`eye-socket right ${isBlinking ? 'blink' : ''}`}>
              <div 
                className="eye-glow"
                style={{
                  transform: `translate(${mousePos.x}px, ${mousePos.y}px)`
                }}
              >
                <div className="pupil" />
                <div className="highlight" />
              </div>
            </div>
          </div>

          {/* Mouth */}
          <div className={`mouth ${isHappy ? 'smile' : ''}`}>
            <div className="mouth-line" />
          </div>

          {/* Side details */}
          <div className="side-panel left" />
          <div className="side-panel right" />
          
          {/* Subtle texture overlay */}
          <div className="texture" />
        </div>

        {/* Neck/base */}
        <div className="neck" />
        
        {/* Glow effect */}
        <div className="ambient-glow" />
      </div>

      <p className="hint">Click to interact</p>
    </div>
  );
}