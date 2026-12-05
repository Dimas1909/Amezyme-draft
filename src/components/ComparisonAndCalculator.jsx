import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Scroll3DSection from './Scroll3DSection';
import Tilt3DCard from './Tilt3DCard';
import IconMinimal from './IconMinimal';

const FREQ_OPTIONS = [
  { label: '3x Seminggu', times: 3 },
  { label: 'Setiap Hari (7x)', times: 7 },
  { label: '2x Sehari (14x)', times: 14 },
];

export default function ComparisonAndCalculator({
  comparison,
  calculator,
  depthMultiplier = 1,
}) {
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(0);
  const [timesPerWeek, setTimesPerWeek] = useState(7);

  const preset = calculator.presets[selectedPresetIdx] || calculator.presets[0];
  const weeklyMl = preset.mlPerUse * timesPerWeek;
  const weeks500 = Math.max(1, Math.round(500 / weeklyMl));
  const weeks1000 = Math.max(1, Math.round(1000 / weeklyMl));
  const weeks5000 = Math.max(1, Math.round(5000 / weeklyMl));

  return (
    <>
      <Scroll3DSection
        id="keunggulan"
        depthMultiplier={depthMultiplier}
        style={{ padding: '88px 0' }}
      >
        <div className="apple-container">
          <div style={{ textAlign: 'center', maxWidth: '740px', margin: '0 auto 46px' }}>
            <span className="eyebrow-pill" style={{ marginBottom: '14px' }}>
              <IconMinimal name="shield-check" size={13} />
              {comparison.eyebrow}
            </span>
            <h2 className="headline-lg" style={{ marginBottom: '14px' }}>
              Sabun Biasa vs.{' '}
              <span className="text-gradient-emerald">Sabun Amezyme.</span>
            </h2>
            <p
              style={{
                fontSize: '1.03rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
              }}
            >
              {comparison.subtitle}
            </p>
          </div>

          <div className="comp-visual-grid" style={{ marginBottom: '22px' }}>
            <Tilt3DCard
              maxTilt={6}
              depthMultiplier={depthMultiplier}
              className="liquid-glass"
              style={{
                borderRadius: '26px',
                padding: '24px',
                borderColor: 'rgba(239, 68, 68, 0.25)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '12px',
                }}
              >
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: '#ef4444',
                  }}
                >
                  Sabun Kimia Biasa
                </span>
                <span
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: 'rgba(239, 68, 68, 0.14)',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ef4444',
                  }}
                >
                  <IconMinimal name="x" size={15} />
                </span>
              </div>
              <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Mengandalkan busa kimia pekat yang sering bikin tangan terasa panas atau
                kering, susah dibilas, dan menyisakan limbah busa di selokan.
              </p>
            </Tilt3DCard>

            <Tilt3DCard
              maxTilt={6}
              depthMultiplier={depthMultiplier}
              className="liquid-glass-strong"
              style={{
                borderRadius: '26px',
                padding: '24px',
                borderColor: 'var(--accent)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '12px',
                }}
              >
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--accent-text)',
                  }}
                >
                  Sabun Ecoenzyme Amezyme
                </span>
                <span
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: 'var(--accent-badge-bg)',
                    border: '1px solid var(--accent)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-text)',
                  }}
                >
                  <IconMinimal name="check" size={15} />
                </span>
              </div>
              <p style={{ fontSize: '0.93rem', color: 'var(--text-heading)', lineHeight: 1.6 }}>
                Ampuh meluruhkan minyak & bau tak sedap secara alami, tetap lembut di kulit
                tangan, cepat kesat saat dibilas, dan ramah lingkungan.
              </p>
            </Tilt3DCard>
          </div>

          <Tilt3DCard
            maxTilt={4}
            depthMultiplier={depthMultiplier}
            scaleOnHover={1.004}
            className="liquid-glass-strong"
            style={{
              borderRadius: '28px',
              padding: 'clamp(16px, 2.8vw, 30px)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {comparison.rows.map((row, idx) => (
                <div
                  key={idx}
                  className="comp-row-grid"
                  style={{
                    padding: '16px 18px',
                    borderRadius: '18px',
                    background: 'var(--row-bg)',
                    border: '1px solid var(--row-border)',
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      color: 'var(--text-heading)',
                    }}
                  >
                    {row.aspect}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '9px',
                      fontSize: '0.88rem',
                      color: 'var(--text-muted)',
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ color: '#ef4444', marginTop: '2px', flexShrink: 0 }}>
                      <IconMinimal name="x" size={15} />
                    </span>
                    <span>{row.conventional}</span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '9px',
                      fontSize: '0.9rem',
                      color: 'var(--text-heading)',
                      fontWeight: 600,
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ color: 'var(--accent)', marginTop: '2px', flexShrink: 0 }}>
                      <IconMinimal name="check" size={16} />
                    </span>
                    <span>{row.amezyme}</span>
                  </div>
                </div>
              ))}
            </div>
          </Tilt3DCard>
        </div>
      </Scroll3DSection>

      <Scroll3DSection
        id="kalkulator"
        depthMultiplier={depthMultiplier}
        style={{ padding: '88px 0' }}
      >
        <div className="apple-container">
          <div style={{ textAlign: 'center', maxWidth: '740px', margin: '0 auto 42px' }}>
            <span className="eyebrow-pill" style={{ marginBottom: '14px' }}>
              <IconMinimal name="calculator" size={13} />
              {calculator.eyebrow}
            </span>
            <h2 className="headline-lg" style={{ marginBottom: '12px' }}>
              Panduan Takaran &{' '}
              <span className="text-gradient-emerald">Simulasi Hematnya.</span>
            </h2>
            <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {calculator.subtitle}
            </p>
          </div>

          <Tilt3DCard
            maxTilt={4}
            depthMultiplier={depthMultiplier}
            scaleOnHover={1.005}
            className="liquid-glass-strong"
            style={{
              borderRadius: '32px',
              padding: 'clamp(20px, 3.8vw, 38px)',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '30px',
              }}
            >
              {calculator.presets.map((p, idx) => {
                const active = idx === selectedPresetIdx;
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPresetIdx(idx)}
                    style={{
                      position: 'relative',
                      background: 'var(--row-bg)',
                      border: '1px solid var(--border-glass)',
                      borderRadius: '9999px',
                      padding: '10px 18px',
                      color: active ? '#041005' : 'var(--text-heading)',
                      fontSize: '0.86rem',
                      fontWeight: active ? 700 : 600,
                      cursor: 'pointer',
                      zIndex: 1,
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="calcPresetMorphV2"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        style={{
                          position: 'absolute',
                          inset: -1,
                          borderRadius: '9999px',
                          background: 'linear-gradient(135deg, #8ae83b 0%, #62c319 100%)',
                          zIndex: -1,
                        }}
                      />
                    )}
                    {p.name}
                  </button>
                );
              })}
            </div>

            <div className="calc-body-grid">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div
                  className="liquid-pill"
                  style={{
                    borderRadius: '20px',
                    padding: '18px 20px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: 'var(--accent-text)',
                      marginBottom: '6px',
                    }}
                  >
                    Takaran Praktis · {preset.name}
                  </div>
                  <div
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 800,
                      color: 'var(--text-heading)',
                      marginBottom: '6px',
                    }}
                  >
                    {preset.unitLabel}
                  </div>
                  <div
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      marginBottom: '6px',
                    }}
                  >
                    {preset.waterGuide}
                  </div>
                  <div
                    style={{
                      fontSize: '0.84rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55,
                    }}
                  >
                    Tips: {preset.note}
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      marginBottom: '10px',
                    }}
                  >
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      Seberapa sering dipakai?
                    </span>
                    <span
                      className="font-display"
                      style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-heading)' }}
                    >
                      {timesPerWeek}x seminggu
                    </span>
                  </div>

                  <input
                    type="range"
                    min={1}
                    max={21}
                    step={1}
                    value={timesPerWeek}
                    onChange={(e) => setTimesPerWeek(Number(e.target.value))}
                    className="apple-slider"
                  />

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
                    {FREQ_OPTIONS.map((opt) => (
                      <button
                        key={opt.times}
                        onClick={() => setTimesPerWeek(opt.times)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '999px',
                          fontSize: '0.76rem',
                          fontWeight: 600,
                          border:
                            timesPerWeek === opt.times
                              ? '1px solid var(--accent)'
                              : '1px solid var(--border-glass)',
                          background:
                            timesPerWeek === opt.times
                              ? 'var(--accent-badge-bg)'
                              : 'var(--row-bg)',
                          color: 'var(--text-heading)',
                          cursor: 'pointer',
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className="liquid-glass"
                style={{
                  borderRadius: '24px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '16px',
                  borderColor: 'var(--accent-badge-border)',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.76rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: 'var(--accent-text)',
                      fontWeight: 700,
                      marginBottom: '14px',
                    }}
                  >
                    Perkiraan Habisnya Kemasan:
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '11px 14px',
                        borderRadius: '14px',
                        background: 'var(--row-bg)',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-heading)' }}>
                          Botol 500 ml
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                          Rp 30.000
                        </div>
                      </div>
                      <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--accent-text)' }}>
                        ± {weeks500} minggu
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '11px 14px',
                        borderRadius: '14px',
                        background: 'var(--row-bg)',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-heading)' }}>
                          Botol 1000 ml (1L)
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                          Rp 50.000
                        </div>
                      </div>
                      <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--accent-text)' }}>
                        ± {weeks1000} minggu
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '12px 14px',
                        borderRadius: '14px',
                        background: 'var(--accent-badge-bg)',
                        border: '1px solid var(--accent-badge-border)',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--text-heading)' }}>
                          Kemasan 5000 ml (5L)
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--accent-text)', fontWeight: 700 }}>
                          Rp 225.000 · Paling Irit
                        </div>
                      </div>
                      <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--accent-text)' }}>
                        ± {weeks5000 >= 8 ? `${Math.round(weeks5000 / 4)} bulan` : `${weeks5000} minggu`}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </Scroll3DSection>

      <style>{`
        .comp-visual-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }
        .comp-row-grid {
          display: grid;
          grid-template-columns: 0.8fr 1.1fr 1.15fr;
          gap: 18px;
          align-items: center;
        }
        .calc-body-grid {
          display: grid;
          grid-template-columns: 1.12fr 0.88fr;
          gap: 24px;
          align-items: stretch;
        }
        @media (max-width: 860px) {
          .comp-visual-grid,
          .comp-row-grid,
          .calc-body-grid {
            grid-template-columns: 1fr;
          }
          .comp-row-grid {
            gap: 8px;
          }
        }
      `}</style>
    </>
  );
}
