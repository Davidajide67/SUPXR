import { useState, useEffect, useRef } from 'react';
import './Robot.css';

export default function SmileyRobot() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isShaking, setIsShaking] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(false);
  const robotRef = useRef(null);
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e) => {
      const rect = robotRef.current?.getBoundingClientRect();
      if (rect) {
        const x = (e.clientX - rect.left - rect.width / 2) / 20;
        const y = (e.clientY - rect.top - rect.height / 2) / 20;
        setMousePos({ x: Math.max(-15, Math.min(15, x)), y: Math.max(-10, Math.min(10, y)) });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Random blinking
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  // Random mouth movement
  useEffect(() => {
    const mouthInterval = setInterval(() => {
      setMouthOpen(true);
      setTimeout(() => setMouthOpen(false), 200);
    }, 4000 + Math.random() * 3000);

    return () => clearInterval(mouthInterval);
  }, []);

  const handleClick = () => {
    if (isShaking) return;
    setIsShaking(true);
    setMouthOpen(true);
    setTimeout(() => {
      setIsShaking(false);
      setMouthOpen(false);
    }, 500);
  };

  return (
    <div className="scene">
      <div
        ref={robotRef}
        className={`robot ${isShaking ? 'shake' : ''}`}
        onClick={handleClick}
        style={{
          '--eye-x': `${mousePos.x}px`,
          '--eye-y': `${mousePos.y}px`,
        }}
      >
        {/* Antenna */}
        <div className="antenna">
          <div className="antenna-stem" />
          <div className={`antenna-bulb ${isShaking ? 'flash' : ''}`} />
        </div>

        {/* Head */}
        <div className="head">
          {/* Eyes container */}
          <div className="eyes">
            <div className={`eye left ${isBlinking ? 'blink' : ''}`}>
              <div className="pupil" />
              <div className="eye-shine" />
            </div>
            <div className={`eye right ${isBlinking ? 'blink' : ''}`}>
              <div className="pupil" />
              <div className="eye-shine" />
            </div>
          </div>

          {/* Mouth */}
          <div className={`mouth ${mouthOpen ? 'open' : ''}`}>
            <div className="mouth-inner" />
          </div>

          {/* Cheeks */}
          <div className="cheek left" />
          <div className="cheek right" />
        </div>

        {/* Body */}
        <div className="body">
          <div className="chest-panel">
            <div className={`heart ${isShaking ? 'pound' : ''}`} />
          </div>
        </div>

        {/* Arms */}
        <div className={`arm left ${isShaking ? 'wave-left' : ''}`}>
          <div className="hand" />
        </div>
        <div className={`arm right ${isShaking ? 'wave-right' : ''}`}>
          <div className="hand" />
        </div>

        {/* Legs */}
        <div className="leg left" />
        <div className="leg right" />

        {/* Shadow */}
        <div className={`shadow ${isShaking ? 'shadow-shake' : ''}`} />
      </div>

      <p className="hint">Move your cursor • Click to tickle</p>
    </div>
  );
}