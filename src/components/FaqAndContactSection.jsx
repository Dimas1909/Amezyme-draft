import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Scroll3DSection from './Scroll3DSection';
import Tilt3DCard from './Tilt3DCard';
import IconMinimal from './IconMinimal';

export default function FaqAndContactSection({
  brand,
  colorMode = 'dark',
  faqs,
  contact,
  depthMultiplier = 1,
}) {
  const [openIdx, setOpenIdx] = useState(0);
  const isLight = colorMode === 'light';
  const fullLogo = isLight
    ? brand.logoFullTransparentLight || brand.logoFullTransparent
    : brand.logoFullTransparent;

  return (
    <Scroll3DSection
      id="kontak"
      depthMultiplier={depthMultiplier}
      style={{ padding: '88px 0 48px' }}
    >
      <div className="apple-container">
        {/* FAQ Section */}
        <div className="faq-contact-layout" style={{ marginBottom: '78px' }}>
          <div>
            <span className="eyebrow-pill" style={{ marginBottom: '14px' }}>
              <IconMinimal name="sparkles" size={13} />
              FAQ
            </span>
            <h2 className="headline-lg" style={{ marginBottom: '14px' }}>
              Jawaban Singkat buat{' '}
              <span className="text-gradient-emerald">Pengunjung Baru.</span>
            </h2>
            <p
              style={{
                fontSize: '0.98rem',
                lineHeight: 1.65,
                color: 'var(--text-secondary)',
              }}
            >
              Beberapa hal yang paling sering ditanyakan seputar pemakaian, daya bersih,
              dan ukuran kemasan Sabun Ecoenzyme Serbaguna Amezyme Dewata.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className="liquid-glass"
                  style={{
                    borderRadius: '22px',
                    overflow: 'hidden',
                    borderColor: isOpen ? 'var(--accent)' : 'var(--border-glass)',
                  }}
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '19px 22px',
                      background: 'none',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '14px',
                      textAlign: 'left',
                      color: 'var(--text-heading)',
                      fontSize: '0.97rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <span>{item.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ color: 'var(--accent-text)', flexShrink: 0 }}
                    >
                      <IconMinimal name="chevron-down" size={18} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div
                          style={{
                            padding: '0 22px 20px',
                            fontSize: '0.92rem',
                            lineHeight: 1.65,
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact & Location Monolith */}
        <Tilt3DCard
          maxTilt={4}
          depthMultiplier={depthMultiplier}
          scaleOnHover={1.006}
          className="liquid-glass-strong"
          style={{
            borderRadius: '32px',
            padding: 'clamp(24px, 4vw, 48px)',
            marginBottom: '52px',
          }}
        >
          <div className="contact-monolith-grid">
            <div>
              <img
                src={fullLogo}
                alt={brand.name}
                style={{
                  height: '74px',
                  width: 'auto',
                  objectFit: 'contain',
                  marginBottom: '18px',
                }}
              />
              <h3 className="headline-md" style={{ marginBottom: '10px' }}>
                Yuk Beralih ke Sabun Bersih Alami!
              </h3>
              <p
                style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.62,
                  color: 'var(--text-secondary)',
                  marginBottom: '22px',
                  maxWidth: '460px',
                }}
              >
                Bisa ambil langsung di lokasi kami di Denpasar Selatan atau diantar
                praktis menggunakan Gojek / kurir ke alamat Anda.
              </p>

              <div
                className="contact-cta-row"
                style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}
              >
                <a
                  href={`https://wa.me/${contact.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-apple-primary"
                >
                  <IconMinimal name="phone" size={16} />
                  Chat WA {contact.whatsappDisplay}
                </a>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-apple-glass"
                >
                  <IconMinimal name="instagram" size={16} />
                  Instagram @{contact.instagram}
                </a>
                <a
                  href={contact.mapsQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-apple-glass"
                >
                  <IconMinimal name="pin" size={16} />
                  Google Maps
                </a>
              </div>
            </div>

            <div className="contact-cards-grid">
              <a
                href={`https://wa.me/${contact.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-pill contact-link-card"
                style={{
                  borderRadius: '20px',
                  padding: '17px 18px',
                  textDecoration: 'none',
                  display: 'block',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: 'var(--accent-text)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '6px',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <IconMinimal name="phone" size={15} />
                    WhatsApp
                  </span>
                  <IconMinimal name="arrow-up-right" size={14} />
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                  {contact.whatsappDisplay}
                </div>
              </a>

              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-pill contact-link-card"
                style={{
                  borderRadius: '20px',
                  padding: '17px 18px',
                  textDecoration: 'none',
                  display: 'block',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: 'var(--accent-text)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '6px',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <IconMinimal name="instagram" size={15} />
                    Instagram Resmi
                  </span>
                  <IconMinimal name="arrow-up-right" size={14} />
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                  @{contact.instagram}
                </div>
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="liquid-pill contact-link-card"
                style={{
                  borderRadius: '20px',
                  padding: '17px 18px',
                  textDecoration: 'none',
                  display: 'block',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: 'var(--accent-text)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '6px',
                  }}
                >
                  <IconMinimal name="mail" size={15} />
                  Email
                </div>
                <div
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    color: 'var(--text-heading)',
                    wordBreak: 'break-all',
                  }}
                >
                  {contact.email}
                </div>
              </a>

              <a
                href={contact.mapsQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-pill contact-link-card"
                style={{
                  borderRadius: '20px',
                  padding: '17px 18px',
                  textDecoration: 'none',
                  display: 'block',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: 'var(--accent-text)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '6px',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <IconMinimal name="pin" size={15} />
                    Lokasi Denpasar, Bali
                  </span>
                  <IconMinimal name="arrow-up-right" size={14} />
                </div>
                <div
                  style={{
                    fontSize: '0.86rem',
                    lineHeight: 1.5,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {contact.address}
                </div>
              </a>
            </div>
          </div>
        </Tilt3DCard>

        {/* Minimalist Public Footer */}
        <footer
          style={{
            paddingTop: '26px',
            borderTop: '1px solid var(--border-glass)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
          }}
        >
          <div>
            Hak Cipta © {new Date().getFullYear()} {brand.name}. {brand.tagline}.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--accent-text)',
                fontSize: '0.82rem',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <IconMinimal name="instagram" size={14} />
              @{contact.instagram}
            </a>
          </div>
        </footer>
      </div>

      <style>{`
        .faq-contact-layout {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 36px;
          align-items: start;
        }
        .contact-monolith-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 32px;
          align-items: center;
        }
        .contact-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        .contact-link-card {
          transition: transform 0.25s ease, border-color 0.25s ease;
        }
        .contact-link-card:hover {
          transform: translateY(-2px);
          border-color: var(--accent);
        }
        @media (max-width: 900px) {
          .faq-contact-layout,
          .contact-monolith-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 560px) {
          .contact-cards-grid {
            grid-template-columns: 1fr;
          }
          .contact-cta-row a {
            width: 100%;
          }
        }
      `}</style>
    </Scroll3DSection>
  );
}
