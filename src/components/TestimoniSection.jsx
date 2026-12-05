import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Scroll3DSection from './Scroll3DSection';
import Tilt3DCard from './Tilt3DCard';
import IconMinimal from './IconMinimal';

/**
 * TestimoniSection
 * ----------------
 * Menampilkan foto-foto tangkapan layar testimoni asli pelanggan
 * dalam balutan bingkai 3D Liquid Glass murni tanpa tambahan caption apa pun.
 */
export default function TestimoniSection({
  testimonials = [],
  depthMultiplier = 1,
}) {
  const [zoomedImg, setZoomedImg] = useState(null);

  return (
    <>
      <Scroll3DSection
        id="testimoni"
        depthMultiplier={depthMultiplier}
        style={{ padding: '88px 0' }}
      >
        <div className="apple-container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px' }}>
            <span className="eyebrow-pill" style={{ marginBottom: '14px' }}>
              <IconMinimal name="sparkles" size={13} />
              Testimoni Asli
            </span>
            <h2 className="headline-lg">
              Kata Mereka yang Sudah{' '}
              <span className="text-gradient-emerald">Mencoba Langsung.</span>
            </h2>
          </div>

          {/* Balanced Liquid Glass Photo Frames — Tanpa Caption Apa Pun */}
          <div className="testimoni-flex-grid">
            {testimonials.map((src, idx) => (
              <div key={idx} className="testimoni-item-wrap">
                <Tilt3DCard
                  maxTilt={8}
                  depthMultiplier={depthMultiplier}
                  scaleOnHover={1.022}
                  onClick={() => setZoomedImg(src)}
                  className="liquid-glass-strong"
                  style={{
                    borderRadius: '28px',
                    padding: '12px',
                    cursor: 'pointer',
                    height: '100%',
                  }}
                >
                  <div
                    style={{
                      borderRadius: '20px',
                      overflow: 'hidden',
                      border: '1px solid rgba(255, 255, 255, 0.14)',
                      background: '#08140a',
                    }}
                  >
                    <img
                      src={src}
                      alt={`Testimoni ${idx + 1}`}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        objectFit: 'contain',
                      }}
                    />
                  </div>
                </Tilt3DCard>
              </div>
            ))}
          </div>
        </div>
      </Scroll3DSection>

      {/* Lightbox Zoom Liquid Glass Modal */}
      <AnimatePresence>
        {zoomedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedImg(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 200,
              background: 'rgba(3, 10, 5, 0.82)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-strong"
              style={{
                position: 'relative',
                padding: '12px',
                borderRadius: '28px',
                maxWidth: '410px',
                width: '100%',
                maxHeight: '88vh',
              }}
            >
              <button
                onClick={() => setZoomedImg(null)}
                aria-label="Tutup"
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '18px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'linear-gradient(180deg, #86e538 0%, #62c319 100%)',
                  border: '1px solid rgba(255,255,255,0.6)',
                  color: '#041005',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.55)',
                  zIndex: 5,
                }}
              >
                <IconMinimal name="x" size={17} />
              </button>
              <img
                src={zoomedImg}
                alt="Testimoni Pelanggan"
                style={{
                  width: '100%',
                  maxHeight: 'calc(90vh - 28px)',
                  objectFit: 'contain',
                  borderRadius: '20px',
                  display: 'block',
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .testimoni-flex-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 20px;
        }
        .testimoni-item-wrap {
          flex: 0 1 calc(33.333% - 14px);
          max-width: 340px;
          min-width: 250px;
        }
        @media (max-width: 900px) {
          .testimoni-item-wrap {
            flex: 0 1 calc(50% - 12px);
          }
        }
        @media (max-width: 560px) {
          .testimoni-item-wrap {
            flex: 0 1 100%;
            max-width: 360px;
          }
        }
      `}</style>
    </>
  );
}
