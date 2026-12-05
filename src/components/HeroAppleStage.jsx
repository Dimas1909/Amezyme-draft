import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from 'framer-motion';
import IconMinimal from './IconMinimal';

export default function HeroAppleStage({
  data,
  onNavigate,
  onQuickSelectSize,
  depthMultiplier = 1,
}) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.45,
  });

  const stageRotateX = useTransform(
    smoothScroll,
    [0, 0.65],
    [9 * depthMultiplier, -10 * depthMultiplier]
  );
  const stageScale = useTransform(smoothScroll, [0, 0.5, 1], [1, 1.04, 0.93]);
  const leftCardY = useTransform(smoothScroll, [0, 1], [0, -65 * depthMultiplier]);
  const rightCardY = useTransform(smoothScroll, [0, 1], [18, -105 * depthMultiplier]);
  const headerY = useTransform(smoothScroll, [0, 0.7], [0, -50]);
  const headerOpacity = useTransform(smoothScroll, [0, 0.6], [1, 0.2]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 180, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 180, damping: 24 });

  const hoverRotateY = useTransform(
    springX,
    [-0.5, 0.5],
    [-10 * depthMultiplier, 10 * depthMultiplier]
  );
  const hoverRotateX = useTransform(
    springY,
    [-0.5, 0.5],
    [8 * depthMultiplier, -8 * depthMultiplier]
  );

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const { hero, brand, products } = data;
  const product = products[0];

  return (
    <section
      id="ikhtisar"
      ref={heroRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        paddingTop: '116px',
        paddingBottom: '76px',
        zIndex: 2,
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        className="morph-orb"
        style={{
          position: 'absolute',
          top: '12%',
          left: '50%',
          marginLeft: '-320px',
          width: '640px',
          height: '420px',
          background:
            'radial-gradient(circle, rgba(102, 198, 28, 0.18) 0%, rgba(22, 82, 39, 0.06) 52%, transparent 75%)',
          filter: 'blur(52px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="apple-container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          style={{
            y: headerY,
            opacity: headerOpacity,
            textAlign: 'center',
            maxWidth: '860px',
            margin: '0 auto 48px',
          }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="headline-xl"
            style={{ marginBottom: '20px', color: 'var(--text-heading)' }}
          >
            {hero.headline}{' '}
            <span className="text-gradient-emerald">{hero.headlineAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
              maxWidth: '710px',
              margin: '0 auto 30px',
              fontWeight: 400,
            }}
          >
            {hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="hero-cta-row"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <button
              onClick={() => onNavigate('produk')}
              className="btn-apple-primary"
            >
              {hero.primaryCta}
              <IconMinimal name="arrow-up-right" size={17} />
            </button>

            <button
              onClick={() => onNavigate('testimoni')}
              className="btn-apple-glass"
            >
              <IconMinimal name="sparkles" size={16} />
              {hero.secondaryCta}
            </button>
          </motion.div>
        </motion.div>

        {/* 3D Interactive Multi-Plane Product Stage */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            perspective: '1400px',
            maxWidth: '1060px',
            margin: '0 auto',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 42, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.95, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            style={{
              rotateX: stageRotateX,
              scale: stageScale,
              transformStyle: 'preserve-3d',
            }}
          >
            <motion.div
              style={{
                rotateX: hoverRotateX,
                rotateY: hoverRotateY,
                transformStyle: 'preserve-3d',
                position: 'relative',
                borderRadius: '34px',
              }}
              className="liquid-glass"
            >
              <div
                style={{
                  borderRadius: '34px',
                  padding: 'clamp(16px, 3vw, 36px)',
                  position: 'relative',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="hero-dual-grid">
                  {/* Card 1: Kemasan Botol 500ml & 1000ml */}
                  <motion.div
                    style={{
                      y: leftCardY,
                      transform: 'translateZ(38px)',
                      transformStyle: 'preserve-3d',
                    }}
                    onClick={() => {
                      onQuickSelectSize?.(1);
                      onNavigate('produk');
                    }}
                    className="hero-product-monolith"
                  >
                    <div
                      style={{
                        position: 'relative',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        aspectRatio: '1 / 1',
                        border: '1px solid rgba(255,255,255,0.18)',
                        boxShadow: '0 24px 54px -16px rgba(0, 0, 0, 0.5)',
                        cursor: 'pointer',
                      }}
                    >
                      <img
                        src={product?.mainImage || '/assets/sabun-spotlight.jpg'}
                        alt="Sabun Ecoenzyme Botol 500ml dan 1000ml"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                        className="monolith-img"
                      />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background:
                            'linear-gradient(180deg, rgba(5,15,7,0.04) 45%, rgba(4,14,6,0.88) 100%)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          top: '14px',
                          left: '14px',
                          padding: '6px 12px',
                          borderRadius: '999px',
                          fontSize: '0.73rem',
                          fontWeight: 700,
                          color: '#e5ffc8',
                          background: 'rgba(10, 28, 13, 0.72)',
                          backdropFilter: 'blur(12px)',
                          border: '1px solid rgba(138, 232, 58, 0.35)',
                        }}
                      >
                        Botol Harian · Mulai Rp 30.000
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '18px',
                          left: '18px',
                          right: '18px',
                          display: 'flex',
                          alignItems: 'flex-end',
                          justifyContent: 'space-between',
                          gap: '12px',
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontSize: '0.74rem',
                              color: '#b7f284',
                              fontWeight: 700,
                              letterSpacing: '0.04em',
                              textTransform: 'uppercase',
                              marginBottom: '4px',
                            }}
                          >
                            Ukuran 500 ml & 1000 ml
                          </div>
                          <h3
                            style={{
                              fontSize: 'clamp(1.08rem, 1.9vw, 1.38rem)',
                              fontWeight: 700,
                              color: '#ffffff',
                            }}
                          >
                            Kemasan Botol Praktis
                          </h3>
                        </div>
                        <span
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'rgba(102, 198, 28, 0.28)',
                            border: '1px solid rgba(138, 232, 58, 0.55)',
                            color: '#ffffff',
                            flexShrink: 0,
                          }}
                        >
                          <IconMinimal name="arrow-up-right" size={16} />
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Card 2: Kemasan 5 Liter dengan Label Baru */}
                  <motion.div
                    style={{
                      y: rightCardY,
                      transform: 'translateZ(56px)',
                      transformStyle: 'preserve-3d',
                    }}
                    onClick={() => {
                      onQuickSelectSize?.(2);
                      onNavigate('produk');
                    }}
                    className="hero-product-monolith"
                  >
                    <div
                      style={{
                        position: 'relative',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        aspectRatio: '1 / 1',
                        border: '1px solid rgba(255,255,255,0.18)',
                        boxShadow: '0 28px 60px -16px rgba(0, 0, 0, 0.55)',
                        cursor: 'pointer',
                      }}
                    >
                      <img
                        src={product?.jerigenImage || '/assets/sabun-jerigen-5l-v2.jpg'}
                        alt="Sabun Ecoenzyme Kemasan 5 Liter"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                        className="monolith-img"
                      />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background:
                            'linear-gradient(180deg, rgba(5,15,7,0.04) 45%, rgba(4,14,6,0.88) 100%)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          top: '14px',
                          left: '14px',
                          padding: '6px 12px',
                          borderRadius: '999px',
                          fontSize: '0.73rem',
                          fontWeight: 700,
                          color: '#e5ffc8',
                          background: 'rgba(10, 28, 13, 0.72)',
                          backdropFilter: 'blur(12px)',
                          border: '1px solid rgba(138, 232, 58, 0.35)',
                        }}
                      >
                        Keluarga & Usaha · Rp 225.000
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '18px',
                          left: '18px',
                          right: '18px',
                          display: 'flex',
                          alignItems: 'flex-end',
                          justifyContent: 'space-between',
                          gap: '12px',
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontSize: '0.74rem',
                              color: '#b7f284',
                              fontWeight: 700,
                              letterSpacing: '0.04em',
                              textTransform: 'uppercase',
                              marginBottom: '4px',
                            }}
                          >
                            Ukuran 5000 ml (5 Liter)
                          </div>
                          <h3
                            style={{
                              fontSize: 'clamp(1.08rem, 1.9vw, 1.38rem)',
                              fontWeight: 700,
                              color: '#ffffff',
                            }}
                          >
                            Kemasan 5 Liter Hemat
                          </h3>
                        </div>
                        <span
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'rgba(102, 198, 28, 0.28)',
                            border: '1px solid rgba(138, 232, 58, 0.55)',
                            color: '#ffffff',
                            flexShrink: 0,
                          }}
                        >
                          <IconMinimal name="arrow-up-right" size={16} />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Floating 3D Liquid Glass Metrics Bar */}
                <div
                  style={{
                    transform: 'translateZ(68px)',
                    marginTop: '22px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                    gap: '12px',
                  }}
                >
                  {hero.floatingStats.map((st, idx) => (
                    <div
                      key={idx}
                      className="liquid-pill"
                      style={{
                        borderRadius: '20px',
                        padding: '15px 18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: '1.32rem',
                            fontWeight: 800,
                            letterSpacing: '-0.03em',
                            color: 'var(--text-heading)',
                          }}
                        >
                          {st.value}{' '}
                          <span
                            style={{
                              fontSize: '0.88rem',
                              fontWeight: 700,
                              color: 'var(--accent)',
                            }}
                          >
                            {st.unit}
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: '0.8rem',
                            color: 'var(--text-secondary)',
                            marginTop: '2px',
                          }}
                        >
                          {st.label}
                        </div>
                      </div>
                      <div
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '12px',
                          background: 'var(--accent-badge-bg)',
                          border: '1px solid var(--accent-badge-border)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--accent-text)',
                          flexShrink: 0,
                        }}
                      >
                        <IconMinimal
                          name={idx === 0 ? 'sparkles' : idx === 1 ? 'droplets' : 'layers'}
                          size={17}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div
          style={{
            textAlign: 'center',
            marginTop: '32px',
            fontSize: '0.75rem',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}
        >
          {brand.tagline} · {brand.origin}
        </div>
      </div>

      <style>{`
        .hero-dual-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
          align-items: center;
        }
        .hero-product-monolith:hover .monolith-img {
          transform: scale(1.05);
        }
        @media (max-width: 740px) {
          .hero-dual-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .hero-cta-row button {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
