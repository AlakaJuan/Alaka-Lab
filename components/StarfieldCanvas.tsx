import React, { useEffect, useRef } from 'react';
import { SpeedLevel, Star } from '../types';

interface StarfieldCanvasProps {
  speedLevel: SpeedLevel;
}

const StarfieldCanvas: React.FC<StarfieldCanvasProps> = ({ speedLevel }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>();
  
  // Speed multiplier configuration
  // 1 = Very Slow (Drifting), 5 = Fast (Warp)
  const speedMap: Record<SpeedLevel, number> = {
    1: 0.2,
    2: 1.0,
    3: 3.0,
    4: 8.0,
    5: 20.0,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    // Set canvas size
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();

    // Star initialization
    const stars: Star[] = [];
    const numStars = 800; // Total stars
    
    // Colors: Mostly white, some deep blue/cyan for that "cosmic" feel
    // Tailwind-ish colors in Hex
    const colors = [
      '#FFFFFF', // White
      '#FFFFFF', // White
      '#F0F9FF', // Sky 50
      '#E0F2FE', // Sky 100
      '#818CF8', // Indigo 400
      '#60A5FA', // Blue 400
    ];

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: (Math.random() - 0.5) * width * 2, // Spread wider than screen
        y: (Math.random() - 0.5) * height * 2,
        z: Math.random() * width,
        pz: Math.random() * width,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 1.5 + 0.5 // Size between 0.5 and 2.0
      });
    }

    const animate = () => {
      // Clear with a slight fade for trail effect if desired, but for meditation clean is better
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const speed = speedMap[speedLevel];

      stars.forEach((star) => {
        // Update Z position (move towards screen)
        star.z -= speed;

        // Reset star if it passes the screen
        if (star.z <= 0) {
          star.z = width;
          star.pz = width; // Reset previous Z
          star.x = (Math.random() - 0.5) * width * 2;
          star.y = (Math.random() - 0.5) * height * 2;
        }

        // Project 3D coordinates to 2D screen
        // Perspective formula: x' = x / z * constant
        const x = (star.x / star.z) * cx + cx;
        const y = (star.y / star.z) * cy + cy;

        // Calculate size based on proximity
        // Closer stars are larger
        const scale = (1 - star.z / width);
        const size = star.size * (scale * 3); // Scale up a bit more as they get close

        // Check if star is within canvas bounds before drawing
        if (x >= 0 && x < width && y >= 0 && y < height) {
          ctx.beginPath();
          ctx.fillStyle = star.color;
          // Add a glow effect
          ctx.shadowBlur = size * 2;
          ctx.shadowColor = star.color;
          
          ctx.arc(x, y, Math.max(0.1, size), 0, Math.PI * 2);
          ctx.fill();
          
          // Reset shadow for performance if needed, but keeping it for aesthetics
          ctx.shadowBlur = 0;
        }
        
        star.pz = star.z;
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [speedLevel]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 block"
    />
  );
};

export default StarfieldCanvas;