'use client';

import { ReactNode, useEffect, useRef } from 'react';

interface Props {
  children: ReactNode;
}

const COLORS = ['#ff6b35', '#f7c59f', '#004e89', '#1a659e', '#7a9e9f', '#fe938c', '#e6b89c'];

export default function BoldTheme({ children }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const shapes: { x: number; y: number; size: number; color: string; speed: number; offset: number }[] = [];

    for (let i = 0; i < 15; i++) {
      shapes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: 30 + Math.random() * 80,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        speed: 0.2 + Math.random() * 0.4,
        offset: Math.random() * Math.PI * 2,
      });
    }

    let animId: number;
    function animate() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      shapes.forEach(shape => {
        const pulse = Math.sin(Date.now() / 2000 + shape.offset) * 0.3 + 0.7;
        ctx!.beginPath();
        ctx!.arc(shape.x, shape.y, shape.size * pulse * 0.5, 0, Math.PI * 2);
        ctx!.fillStyle = shape.color + '15';
        ctx!.fill();

        ctx!.beginPath();
        ctx!.arc(shape.x - 20, shape.y - 20, shape.size * pulse * 0.3, 0, Math.PI * 2);
        ctx!.fillStyle = shape.color + '10';
        ctx!.fill();
      });
      animId = requestAnimationFrame(animate);
    }
    animate();

    const handleResize = () => {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#fff8f0] via-white to-[#f0f4ff]">
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: 0, opacity: 0.6 }} />
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {children}
      </div>
    </div>
  );
}
