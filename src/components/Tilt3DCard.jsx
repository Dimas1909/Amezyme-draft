import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';

/**
 * Tilt3DCard
 * ----------
 * Memberikan efek 3D fisik yang halus (spring-damped perspective) setiap kali di-hover,
 * lengkap dengan pantulan cahaya Liquid Glass (specular glare) yang mengikuti kursor.
 */
export default function Tilt3DCard({
  children,
  className = '',
  style = {},
  maxTilt = 10,
  glareOpacity = 0.22,
  scaleOnHover = 1.018,
  depthMultiplier = 1,
  onClick,
}) {
  const cardRef = useRef(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const isHovered = useMotionValue(0);

  const springConfig = { stiffness: 230, damping: 24, mass: 0.55 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);
  const smoothGlareX = useSpring(glareX, springConfig);
  const smoothGlareY = useSpring(glareY, springConfig);
  const smoothHover = useSpring(isHovered, { stiffness: 200, damping: 26 });

  const effectiveTilt = maxTilt * depthMultiplier;
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [effectiveTilt, -effectiveTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-effectiveTilt, effectiveTilt]);
  const scale = useTransform(smoothHover, [0, 1], [1, scaleOnHover]);

  const glareBackground = useMotionTemplate`radial-gradient(480px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255, 255, 255, ${glareOpacity}), rgba(102, 198, 28, 0.08) 38%, transparent 72%)`;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set(px - 0.5);
    rawY.set(py - 0.5);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseEnter = () => {
    isHovered.set(1);
  };

  const handleMouseLeave = () => {
    isHovered.set(0);
    rawX.set(0);
    rawY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <div style={{ perspective: '1250px' }} className="tilt-3d-wrapper">
      <motion.div
        ref={cardRef}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
          ...style,
        }}
        className={className}
      >
        {children}

        {/* Specular Liquid Glass Glare Overlay */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            pointerEvents: 'none',
            background: glareBackground,
            opacity: smoothHover,
            zIndex: 3,
            mixBlendMode: 'screen',
          }}
        />
      </motion.div>
    </div>
  );
}
