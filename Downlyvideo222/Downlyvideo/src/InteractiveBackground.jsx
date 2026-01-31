import React, { useState, useEffect, useCallback } from 'react';
import "./styles/InteractiveBackground.css"

const InteractiveBackground = () => {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [particles, setParticles] = useState([]);

  const handleMouseMove = useCallback((e) => {
    const { clientX, clientY } = e;
    setMousePos({ x: clientX, y: clientY });

    // إضافة الجزيئات عند الحركة (تأثير الشرارات الإلكترونية)
    if (Math.random()  > -300) {
      const newParticle = {
        id: Math.random(),
        x: clientX,
        y: clientY,
        size: Math.random() * 3 + 4,
        opacity: 1
      };
      setParticles(prev => [...prev.slice(-20), newParticle]);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  // انيميشن تلاشي الجزيئات
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => 
        prev.map(p => ({ ...p, opacity: p.opacity - 0.05 }))
            .filter(p => p.opacity > 0)
      );
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className="bg-container" 
      style={{ '--x': `${mousePos.x}px`, '--y': `${mousePos.y}px` }}
    >
      {/* طبقة الشبكة الثابتة (ظاهرة دائماً بالخلفية) */}
      <div className="geometric-grid-base" />

      {/* طبقة الشبكة النشطة (تضيء وتبرز عند مرور الماوس) */}
      <div className="geometric-grid-active" />

      {/* هالة النيون التي تتبع الماوس */}
      <div className="mouse-glow" />

      {/* الجزيئات (النقاط المتلاشية) */}
      {particles.map(p => (
        <div 
          key={p.id}
          className="particle"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            transform: `translate(-50%, -50%)`
          }}
        />
      ))}
    </div>
  );
};

export default InteractiveBackground;