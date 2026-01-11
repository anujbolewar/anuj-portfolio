import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * DigitalGlobe Component - 3D rotating wireframe globe
 * @description Hacker-style animated globe with neon grid and glow effects
 */

const DigitalGlobe = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const size = 300;
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = 120;

    // Set canvas size
    canvas.width = size;
    canvas.height = size;

    // Globe rotation angle
    let rotationAngle = 0;

    // Draw globe
    const drawGlobe = () => {
      // Clear canvas
      ctx.clearRect(0, 0, size, size);

      // Save context
      ctx.save();

      // Translate to center
      ctx.translate(centerX, centerY);

      // Rotate
      rotationAngle += 0.003;

      // Create glow effect
      const gradient = ctx.createRadialGradient(0, 0, radius * 0.5, 0, 0, radius * 1.5);
      gradient.addColorStop(0, 'rgba(6, 182, 212, 0.05)');
      gradient.addColorStop(0.5, 'rgba(6, 182, 212, 0.02)');
      gradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Draw latitude lines
      const latitudes = 8;
      for (let i = 0; i < latitudes; i++) {
        const lat = (Math.PI / latitudes) * i - Math.PI / 2;
        const r = Math.cos(lat) * radius;
        const y = Math.sin(lat) * radius;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(6, 182, 212, ${0.3 + Math.sin(rotationAngle * 2 + i) * 0.1})`;
        ctx.lineWidth = 1;

        for (let lon = 0; lon <= Math.PI * 2; lon += 0.1) {
          const adjustedLon = lon + rotationAngle;
          const x = Math.cos(adjustedLon) * r;
          const z = Math.sin(adjustedLon) * r;
          
          // 3D to 2D projection
          const scale = 1 / (1 + z / (radius * 2));
          const projX = x * scale;
          const projY = y * scale;

          if (z > 0) {
            // Front of globe
            ctx.lineTo(projX, projY);
          } else {
            // Back of globe (more transparent)
            ctx.moveTo(projX, projY);
          }
        }

        ctx.stroke();
      }

      // Draw longitude lines
      const longitudes = 16;
      for (let i = 0; i < longitudes; i++) {
        const lon = (Math.PI * 2 / longitudes) * i;
        
        ctx.beginPath();
        ctx.strokeStyle = `rgba(6, 182, 212, ${0.4 + Math.sin(rotationAngle + i * 0.5) * 0.15})`;
        ctx.lineWidth = 1;

        for (let lat = -Math.PI / 2; lat <= Math.PI / 2; lat += 0.05) {
          const adjustedLon = lon + rotationAngle;
          const r = Math.cos(lat) * radius;
          const x = Math.cos(adjustedLon) * r;
          const z = Math.sin(adjustedLon) * r;
          const y = Math.sin(lat) * radius;

          // 3D to 2D projection
          const scale = 1 / (1 + z / (radius * 2));
          const projX = x * scale;
          const projY = y * scale;

          if (z > 0) {
            ctx.lineTo(projX, projY);
          } else {
            ctx.moveTo(projX, projY);
          }
        }

        ctx.stroke();
      }

      // Draw equator highlight
      ctx.beginPath();
      ctx.strokeStyle = `rgba(6, 182, 212, ${0.6 + Math.sin(rotationAngle * 3) * 0.2})`;
      ctx.lineWidth = 2;
      for (let lon = 0; lon <= Math.PI * 2; lon += 0.05) {
        const adjustedLon = lon + rotationAngle;
        const x = Math.cos(adjustedLon) * radius;
        const z = Math.sin(adjustedLon) * radius;
        
        const scale = 1 / (1 + z / (radius * 2));
        const projX = x * scale;
        const projY = 0;

        if (z > 0) {
          ctx.lineTo(projX, projY);
        } else {
          ctx.moveTo(projX, projY);
        }
      }
      ctx.stroke();

      // Draw glowing dots at intersections (sparse)
      const dotCount = 40;
      for (let i = 0; i < dotCount; i++) {
        const lat = Math.random() * Math.PI - Math.PI / 2;
        const lon = Math.random() * Math.PI * 2 + rotationAngle * 0.5;
        
        const r = Math.cos(lat) * radius;
        const x = Math.cos(lon) * r;
        const z = Math.sin(lon) * r;
        const y = Math.sin(lat) * radius;

        if (z > 0) {
          const scale = 1 / (1 + z / (radius * 2));
          const projX = x * scale;
          const projY = y * scale;

          // Pulsing effect
          const pulse = 0.5 + Math.sin(rotationAngle * 5 + i) * 0.5;
          const alpha = 0.3 + pulse * 0.4;

          // Glow
          const dotGradient = ctx.createRadialGradient(projX, projY, 0, projX, projY, 4);
          dotGradient.addColorStop(0, `rgba(6, 182, 212, ${alpha})`);
          dotGradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
          ctx.fillStyle = dotGradient;
          ctx.beginPath();
          ctx.arc(projX, projY, 4, 0, Math.PI * 2);
          ctx.fill();

          // Bright center
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.8})`;
          ctx.beginPath();
          ctx.arc(projX, projY, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      // Continue animation
      requestAnimationFrame(drawGlobe);
    };

    // Start animation
    drawGlobe();

    // Cleanup on unmount
    return () => {
      ctx.clearRect(0, 0, size, size);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative"
    >
      {/* Outer glow container */}
      <div className="absolute inset-0 blur-xl opacity-30">
        <div className="w-full h-full rounded-full bg-cyan-500/20" />
      </div>

      {/* Main canvas */}
      <div className="relative">
        <canvas
          ref={canvasRef}
          className="relative z-10"
          style={{
            filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.3))',
          }}
        />

        {/* Scanline overlay */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full opacity-20">
          <div className="scanline-effect" />
        </div>

        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400/40" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400/40" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400/40" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400/40" />
      </div>

      {/* Info label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
      >
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400/60">
          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
          <span>NETWORK STATUS: ACTIVE</span>
        </div>
      </motion.div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${10 + i * 20}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.6, 0.2],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      <style jsx>{`
        .scanline-effect {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            transparent 50%,
            rgba(6, 182, 212, 0.1) 50%
          );
          background-size: 100% 4px;
          animation: scanline 8s linear infinite;
        }

        @keyframes scanline {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }
      `}</style>
    </motion.div>
  );
};

export default DigitalGlobe;
