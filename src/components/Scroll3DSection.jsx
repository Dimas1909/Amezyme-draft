import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Scroll3DSection
 * ---------------
 * Memberikan efek transisi perspektif ruang 3D sinematik seperti halaman flagship Apple
 * setiap kali pengguna melakukan scroll masuk, melintasi, dan keluar dari sebuah seksi.
 */
export default function Scroll3DSection({
  id,
  children,
  className = '',
  style = {},
  depthMultiplier = 1,
}) {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  const maxAngle = 9 * depthMultiplier;
  const rotateX = useTransform(
    smoothProgress,
    [0, 0.24, 0.5, 0.78, 1],
    [maxAngle, 0, 0, 0, -maxAngle * 0.75]
  );

  const scale = useTransform(
    smoothProgress,
    [0, 0.22, 0.5, 0.8, 1],
    [1 - 0.065 * depthMultiplier, 1, 1, 1, 1 - 0.045 * depthMultiplier]
  );

  const y = useTransform(
    smoothProgress,
    [0, 0.22, 0.8, 1],
    [54 * depthMultiplier, 0, 0, -36 * depthMultiplier]
  );

  const opacity = useTransform(
    smoothProgress,
    [0, 0.14, 0.86, 1],
    [0.25, 1, 1, 0.35]
  );

  return (
    <section
      id={id}
      ref={sectionRef}
      style={{
        position: 'relative',
        perspective: '1500px',
        zIndex: 2,
        ...style,
      }}
      className={className}
    >
      <motion.div
        style={{
          rotateX,
          scale,
          y,
          opacity,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </section>
  );
}
