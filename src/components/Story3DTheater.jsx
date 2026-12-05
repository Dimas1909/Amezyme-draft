import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Scroll3DSection from './Scroll3DSection';
import Tilt3DCard from './Tilt3DCard';
import IconMinimal from './IconMinimal';

export default function Story3DTheater({
  storyStages,
  bentoHighlights,
  depthMultiplier = 1,
}) {
  const [activeStage, setActiveStage] = useState(0);
  const current = storyStages[activeStage] || storyStages[0];

  const morphShapes = [
    '34px 26px 38px 26px',
    '26px 38px 26px 36px',
    '36px 28px 34px 28px',
  ];

  return (
    <Scroll3DSection
      id="cerita"
      depthMultiplier={depthMultiplier}
      style={{ padding: '88px 0' }}
    >
      <div className="apple-container">
        {/* Section Heading */}
        <div style={{ maxWidth: '760px', marginBottom: '46px' }}>
          <span className="eyebrow-pill" style={{ marginBottom: '14px' }}>
            <IconMinimal name="sprout" size={13} />
            Kenalan Dulu Yuk
          </span>
          <h2 className="headline-lg" style={{ marginBottom: '14px' }}>
            Bersih Maksimal dari Bahan Alami.{' '}
            <span className="text-gradient-emerald">
              Praktis buat Sehari-hari.
            </span>
          </h2>
          <p
            style={{
              fontSize: '1.05rem',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
            }}
          >
            Baru pertama kali dengar tentang Sabun Ecoenzyme? Ini alasan kenapa makin
            banyak keluarga di Bali beralih memakai Amezyme Dewata setiap hari.
          </p>
        </div>

        {/* Interactive 3D Morphing Storytelling Theater */}
        <div className="story-theater-grid" style={{ marginBottom: '76px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {storyStages.map((st, idx) => {
              const isSelected = idx === activeStage;
              return (
                <Tilt3DCard
                  key={st.id}
                  maxTilt={6}
                  depthMultiplier={depthMultiplier}
                  scaleOnHover={1.01}
                  onClick={() => setActiveStage(idx)}
                  className="liquid-glass"
                  style={{
                    borderRadius: '24px',
                    padding: '22px 24px',
                    cursor: 'pointer',
                    borderColor: isSelected
                      ? 'var(--accent)'
                      : 'var(--border-glass)',
                    background: isSelected ? 'var(--accent-badge-bg)' : undefined,
                    transition: 'border-color 0.3s ease, background 0.3s ease',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '6px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        color: isSelected ? 'var(--accent-text)' : 'var(--text-muted)',
                      }}
                    >
                      {st.step} · {st.label}
                    </span>
                    {isSelected && (
                      <motion.span
                        layoutId="storyActiveDot"
                        style={{
                          width: '9px',
                          height: '9px',
                          borderRadius: '50%',
                          background: 'var(--accent)',
                          boxShadow: '0 0 10px var(--accent)',
                        }}
                      />
                    )}
                  </div>

                  <h3
                    style={{
                      fontSize: '1.16rem',
                      fontWeight: 700,
                      color: 'var(--text-heading)',
                      marginBottom: isSelected ? '8px' : '0',
                    }}
                  >
                    {st.title}
                  </h3>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p
                          style={{
                            fontSize: '0.94rem',
                            lineHeight: 1.62,
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {st.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Tilt3DCard>
              );
            })}
          </div>

          {/* Right 3D Morphing Showcase Frame */}
          <Tilt3DCard
            maxTilt={10}
            depthMultiplier={depthMultiplier}
            className="liquid-glass-strong morph-frame"
            style={{
              borderRadius: morphShapes[activeStage % morphShapes.length],
              padding: '16px',
            }}
          >
            <div
              style={{
                position: 'relative',
                borderRadius: '22px',
                overflow: 'hidden',
                aspectRatio: '1 / 1',
                width: '100%',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </AnimatePresence>

              <div
                style={{
                  position: 'absolute',
                  bottom: '14px',
                  left: '14px',
                  right: '14px',
                  borderRadius: '18px',
                  padding: '13px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  background: 'rgba(8, 22, 10, 0.82)',
                  backdropFilter: 'blur(18px)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  transform: 'translateZ(36px)',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '1.08rem',
                      fontWeight: 700,
                      color: '#b7f284',
                    }}
                  >
                    {current.metric}
                  </div>
                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: 'rgba(235, 246, 233, 0.82)',
                    }}
                  >
                    {current.metricSub}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {storyStages.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      onClick={() => setActiveStage(dotIdx)}
                      aria-label={`Bagian ${dotIdx + 1}`}
                      style={{
                        width: dotIdx === activeStage ? '22px' : '8px',
                        height: '8px',
                        borderRadius: '999px',
                        border: 'none',
                        background:
                          dotIdx === activeStage
                            ? '#7fe030'
                            : 'rgba(255,255,255,0.3)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>

        {/* Balanced 6-Card (3x2) Persuasive Grid — Zero Empty Gaps */}
        <div className="bento-apple-grid">
          {bentoHighlights.map((item) => (
            <Tilt3DCard
              key={item.id}
              maxTilt={7}
              depthMultiplier={depthMultiplier}
              className="liquid-glass"
              style={{
                borderRadius: '28px',
                padding: 'clamp(22px, 2.8vw, 30px)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '22px',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-text)',
                    marginBottom: '8px',
                  }}
                >
                  {item.eyebrow}
                </div>
                <h3
                  className="headline-md"
                  style={{
                    fontSize: 'clamp(1.24rem, 1.9vw, 1.56rem)',
                    color: 'var(--text-heading)',
                    marginBottom: '10px',
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.93rem',
                    lineHeight: 1.6,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {item.description}
                </p>
              </div>

              <div
                style={{
                  paddingTop: '16px',
                  borderTop: '1px solid var(--border-glass)',
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '8px',
                }}
              >
                <span
                  className="text-gradient-emerald font-display"
                  style={{
                    fontSize: 'clamp(1.45rem, 2.2vw, 1.85rem)',
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                  }}
                >
                  {item.stat}
                </span>
                <span
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  {item.statLabel}
                </span>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>

      <style>{`
        .story-theater-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 26px;
          align-items: center;
        }
        .bento-apple-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          align-items: stretch;
        }
        .bento-apple-grid > .tilt-3d-wrapper {
          height: 100%;
        }
        @media (max-width: 960px) {
          .story-theater-grid {
            grid-template-columns: 1fr;
          }
          .bento-apple-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 620px) {
          .bento-apple-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </Scroll3DSection>
  );
}
