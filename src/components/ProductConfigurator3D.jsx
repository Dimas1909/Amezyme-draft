import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Scroll3DSection from './Scroll3DSection';
import Tilt3DCard from './Tilt3DCard';
import IconMinimal from './IconMinimal';

export default function ProductConfigurator3D({
  products,
  selectedSizeIdx,
  onSelectSizeIdx,
  onAddToCart,
  depthMultiplier = 1,
}) {
  const product = products[0];
  const slides = product.slideshowImages || [
    { src: product.mainImage, caption: product.name },
  ];

  const [slideIdx, setSlideIdx] = useState(0);

  const currentSize =
    product.sizes[selectedSizeIdx] || product.sizes[1] || product.sizes[0];
  const activeSlide = slides[slideIdx % slides.length] || slides[0];

  // Auto-advance smooth slideshow every 6 seconds
  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length, slideIdx]);

  const handleSizeClick = (sIdx) => {
    onSelectSizeIdx(sIdx);
    if (product.sizes[sIdx]?.volumeMl >= 5000 && slides.length > 1) {
      setSlideIdx(1);
    } else if (slideIdx === 1) {
      setSlideIdx(0);
    }
  };

  return (
    <Scroll3DSection
      id="produk"
      depthMultiplier={depthMultiplier}
      style={{ padding: '92px 0' }}
    >
      <div className="apple-container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '48px',
          }}
        >
          <span className="eyebrow-pill" style={{ marginBottom: '14px' }}>
            <IconMinimal name="droplets" size={13} />
            Produk & Daftar Harga Resmi
          </span>

          <h2 className="headline-lg" style={{ marginBottom: '14px', maxWidth: '780px' }}>
            Pilih Ukuran Kemasan{' '}
            <span className="text-gradient-emerald">Sesuai Kebutuhan Rumah.</span>
          </h2>

          <p
            style={{
              fontSize: '1.03rem',
              color: 'var(--text-secondary)',
              maxWidth: '640px',
              lineHeight: 1.62,
            }}
          >
            Tersedia mulai dari botol praktis 500 ml, ukuran favorit 1000 ml (1 Liter),
            hingga kemasan 5 Liter (5000 ml) yang super hemat.
          </p>
        </div>

        <div className="configurator-grid" style={{ marginBottom: '64px' }}>
          {/* Left Smooth 6-Second Auto Slideshow */}
          <div>
            <Tilt3DCard
              maxTilt={10}
              depthMultiplier={depthMultiplier}
              className="liquid-glass-strong"
              style={{
                borderRadius: '32px',
                padding: '18px',
                position: 'relative',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  aspectRatio: '1 / 1',
                  background: '#061308',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${slideIdx}-${activeSlide.src}`}
                    src={activeSlide.src}
                    alt={activeSlide.caption}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{
                      opacity: 1,
                      scale: currentSize.scaleFactor || 1,
                    }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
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
                    padding: '12px 16px',
                    background: 'rgba(6, 18, 8, 0.8)',
                    backdropFilter: 'blur(18px)',
                    border: '1px solid rgba(255,255,255,0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    transform: 'translateZ(36px)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: '0.71rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        color: '#b7f284',
                        fontWeight: 700,
                      }}
                    >
                      {product.name} · {currentSize.size}
                    </div>
                    <div
                      style={{
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        color: '#ffffff',
                        marginTop: '2px',
                      }}
                    >
                      {activeSlide.caption}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSlideIdx(idx)}
                        aria-label={`Foto ${idx + 1}`}
                        style={{
                          width: idx === slideIdx ? '22px' : '7px',
                          height: '7px',
                          borderRadius: '999px',
                          border: 'none',
                          background:
                            idx === slideIdx
                              ? '#86e538'
                              : 'rgba(255, 255, 255, 0.34)',
                          cursor: 'pointer',
                          transition: 'all 0.35s ease',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* Right Product Details & Size Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            <div>
              <div
                style={{
                  fontSize: '0.84rem',
                  color: 'var(--accent-text)',
                  fontWeight: 700,
                  marginBottom: '6px',
                }}
              >
                {product.subtitle}
              </div>
              <h3
                className="headline-lg"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.7rem)', marginBottom: '12px' }}
              >
                {product.name}
              </h3>
              <p
                style={{
                  fontSize: '0.98rem',
                  lineHeight: 1.65,
                  color: 'var(--text-secondary)',
                }}
              >
                {product.description}
              </p>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '12px',
                  flexWrap: 'wrap',
                  gap: '6px',
                }}
              >
                <span
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    color: 'var(--text-heading)',
                  }}
                >
                  Pilih Ukuran & Harga
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Klik salah satu ukuran di bawah
                </span>
              </div>

              <div className="size-cards-grid">
                {product.sizes.map((sz, sIdx) => {
                  const isSel = sIdx === selectedSizeIdx;
                  return (
                    <button
                      key={sz.size}
                      onClick={() => handleSizeClick(sIdx)}
                      className="liquid-glass"
                      style={{
                        position: 'relative',
                        textAlign: 'left',
                        padding: '16px',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        borderColor: isSel
                          ? 'var(--accent)'
                          : 'var(--border-glass)',
                        background: isSel ? 'var(--accent-badge-bg)' : undefined,
                        boxShadow: isSel
                          ? '0 12px 28px -10px rgba(82, 179, 14, 0.35)'
                          : undefined,
                        transition: 'all 0.25s ease',
                        color: 'var(--text-heading)',
                      }}
                    >
                      {sz.popular && (
                        <span
                          style={{
                            position: 'absolute',
                            top: '-10px',
                            right: '12px',
                            background: 'linear-gradient(180deg, #86e538 0%, #62c319 100%)',
                            color: '#041005',
                            fontSize: '0.66rem',
                            fontWeight: 800,
                            padding: '2px 9px',
                            borderRadius: '999px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em',
                          }}
                        >
                          Terlaris
                        </span>
                      )}
                      <div
                        style={{
                          fontSize: '1.22rem',
                          fontWeight: 800,
                          letterSpacing: '-0.02em',
                          marginBottom: '4px',
                          color: 'var(--text-heading)',
                        }}
                      >
                        {sz.size}
                      </div>
                      <div
                        style={{
                          fontSize: '0.76rem',
                          color: 'var(--text-secondary)',
                          marginBottom: '8px',
                          lineHeight: 1.35,
                        }}
                      >
                        {sz.label}
                      </div>
                      <div
                        style={{
                          fontSize: '0.98rem',
                          fontWeight: 800,
                          color: 'var(--accent-text)',
                        }}
                      >
                        {sz.price}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Info Keunggulan Ukuran Terpilih */}
            <div
              className="liquid-pill"
              style={{
                borderRadius: '20px',
                padding: '15px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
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
                <IconMinimal name="sparkles" size={18} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: '0.74rem',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    fontWeight: 700,
                  }}
                >
                  Keuntungan Kemasan {currentSize.size}
                </div>
                <div
                  style={{
                    fontSize: '0.91rem',
                    color: 'var(--text-heading)',
                    fontWeight: 500,
                    lineHeight: 1.45,
                  }}
                >
                  {currentSize.yieldInfo}
                </div>
              </div>
            </div>

            {/* Order Action Button (Mengarah ke Drawer Pemesanan + Struk Liquid Glass) */}
            <div className="order-cta-group" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <button
                onClick={() =>
                  onAddToCart({
                    productId: product.id,
                    productName: product.name,
                    size: currentSize.size,
                    price: currentSize.price,
                    priceNum: currentSize.priceNum,
                    showPrice: currentSize.showPrice,
                    image:
                      currentSize.volumeMl >= 5000
                        ? product.jerigenImage
                        : product.mainImage,
                  })
                }
                className="btn-apple-primary"
                style={{ width: '100%' }}
              >
                <IconMinimal name="bag" size={17} />
                Buat Pesanan & Cetak Struk ({currentSize.size} · {currentSize.price})
              </button>
            </div>
          </div>
        </div>

        {/* 4 Core Everyday Functions Grid + Catatan Tambahan */}
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px',
              marginBottom: '24px',
            }}
          >
            <h3 className="headline-md">{product.functionsTitle}</h3>
            <span style={{ fontSize: '0.86rem', color: 'var(--accent-text)', fontWeight: 600 }}>
              {product.functionsExtraNote}
            </span>
          </div>

          <div className="functions-grid">
            {product.functions.map((fn, fnIdx) => (
              <Tilt3DCard
                key={fn.id}
                maxTilt={8}
                depthMultiplier={depthMultiplier}
                className="liquid-glass"
                style={{
                  borderRadius: '24px',
                  padding: '24px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '14px',
                      background: 'var(--accent-badge-bg)',
                      border: '1px solid var(--accent-badge-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-text)',
                      transform: 'translateZ(20px)',
                    }}
                  >
                    <IconMinimal name={fn.icon} size={20} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--text-muted)',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    0{fnIdx + 1}
                  </span>
                </div>

                <div style={{ transform: 'translateZ(14px)' }}>
                  <h4
                    style={{
                      fontSize: '1.08rem',
                      fontWeight: 700,
                      color: 'var(--text-heading)',
                      marginBottom: '4px',
                    }}
                  >
                    {fn.title}
                  </h4>
                  <div
                    style={{
                      fontSize: '0.73rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: 'var(--accent-text)',
                      marginBottom: '8px',
                      fontWeight: 700,
                    }}
                  >
                    {fn.en}
                  </div>
                  <p
                    style={{
                      fontSize: '0.88rem',
                      lineHeight: 1.58,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {fn.desc}
                  </p>
                </div>
              </Tilt3DCard>
            ))}
          </div>

          {/* Highlight Strip Note: *Dan pembersihan lain yang membutuhkan sabun */}
          <div
            className="liquid-pill"
            style={{
              marginTop: '18px',
              borderRadius: '18px',
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              textAlign: 'center',
              fontSize: '0.92rem',
              fontWeight: 600,
              color: 'var(--text-heading)',
            }}
          >
            <IconMinimal
              name="sparkles"
              size={16}
              style={{ color: 'var(--accent)', flexShrink: 0 }}
            />
            <span>{product.functionsExtraNote}</span>
          </div>
        </div>
      </div>

      <style>{`
        .configurator-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 34px;
          align-items: start;
        }
        .size-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }
        .functions-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        @media (max-width: 980px) {
          .configurator-grid {
            grid-template-columns: 1fr;
          }
          .functions-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 580px) {
          .size-cards-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .functions-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </Scroll3DSection>
  );
}
