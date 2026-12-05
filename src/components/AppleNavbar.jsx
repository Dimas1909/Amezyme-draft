import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IconMinimal from './IconMinimal';

const NAV_ITEMS = [
  { id: 'ikhtisar', label: 'Beranda' },
  { id: 'cerita', label: 'Tentang Sabun' },
  { id: 'produk', label: 'Ukuran & Harga' },
  { id: 'keunggulan', label: 'Perbandingan' },
  { id: 'kalkulator', label: 'Takaran Pakai' },
  { id: 'testimoni', label: 'Testimoni' },
  { id: 'kontak', label: 'FAQ & Kontak' },
];

export default function AppleNavbar({
  brand,
  instagramUrl,
  colorMode = 'dark',
  onToggleColorMode,
  activeSection,
  onNavigate,
  cartCount,
  onOpenCart,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLight = colorMode === 'light';
  const navLogo = isLight
    ? brand.logoTransparentLight || brand.logoTransparent
    : brand.logoTransparent;

  return (
    <>
      <header
        className="no-print"
        style={{
          position: 'fixed',
          top: scrolled ? '10px' : '16px',
          left: 0,
          right: 0,
          zIndex: 60,
          padding: '0 12px',
          transition: 'top 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div
          className="liquid-glass-strong"
          style={{
            maxWidth: scrolled ? '1160px' : '1220px',
            margin: '0 auto',
            borderRadius: '9999px',
            padding: '7px 12px 7px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            transition: 'max-width 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Brand Logo */}
          <button
            onClick={() => onNavigate('ikhtisar')}
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              padding: '2px 0',
              flexShrink: 0,
            }}
            aria-label="Kembali ke atas"
          >
            <img
              src={navLogo}
              alt={brand.name}
              style={{
                height: '32px',
                width: 'auto',
                objectFit: 'contain',
              }}
            />
          </button>

          {/* Desktop Navigation Links with Morphing Pill */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2px',
            }}
            className="desktop-nav"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  style={{
                    position: 'relative',
                    background: 'none',
                    border: 'none',
                    padding: '7px 12px',
                    borderRadius: '9999px',
                    color: isActive ? 'var(--text-heading)' : 'var(--text-secondary)',
                    fontSize: '0.81rem',
                    fontWeight: isActive ? 700 : 500,
                    letterSpacing: '-0.01em',
                    cursor: 'pointer',
                    transition: 'color 0.2s ease',
                    whiteSpace: 'nowrap',
                    zIndex: 1,
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="appleNavMorphPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '9999px',
                        background: 'var(--accent-badge-bg)',
                        border: '1px solid var(--accent-badge-border)',
                        zIndex: -1,
                      }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
            {/* Instagram Quick Button */}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram @amezyme.dewata"
              aria-label="Instagram Amezyme Dewata"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: 'var(--row-bg)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-heading)',
                textDecoration: 'none',
                transition: 'transform 0.2s ease',
              }}
            >
              <IconMinimal name="instagram" size={15} />
            </a>

            {/* Light / Dark Mode Switch */}
            <button
              onClick={onToggleColorMode}
              title={isLight ? 'Ganti ke Mode Gelap' : 'Ganti ke Mode Terang'}
              aria-label={isLight ? 'Ganti ke Mode Gelap' : 'Ganti ke Mode Terang'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '5px',
                height: '34px',
                padding: '0 11px',
                borderRadius: '9999px',
                background: 'var(--row-bg)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-heading)',
                fontSize: '0.76rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <IconMinimal name={isLight ? 'moon' : 'sun'} size={15} />
              <span className="hide-md">{isLight ? 'Gelap' : 'Terang'}</span>
            </button>

            {/* Order Bag Button */}
            <button
              onClick={onOpenCart}
              aria-label="Buat Pesanan"
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                height: '34px',
                padding: '0 12px',
                borderRadius: '9999px',
                background: 'var(--row-bg)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-heading)',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <IconMinimal name="bag" size={15} />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  style={{
                    background: 'var(--accent)',
                    color: '#ffffff',
                    borderRadius: '9999px',
                    padding: '1px 6px',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                  }}
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* Primary CTA Pill */}
            <button
              onClick={() => onNavigate('produk')}
              className="hide-sm"
              style={{
                height: '34px',
                padding: '0 15px',
                borderRadius: '9999px',
                fontSize: '0.79rem',
                fontWeight: 700,
                border: '1px solid rgba(255, 255, 255, 0.42)',
                background: 'linear-gradient(180deg, #86e538 0%, #62c319 100%)',
                color: '#041005',
                cursor: 'pointer',
                boxShadow: '0 6px 18px -4px rgba(82, 179, 14, 0.45)',
              }}
            >
              Pesan
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="mobile-menu-btn"
              aria-label="Menu Navigasi"
              style={{
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: 'var(--row-bg)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-heading)',
                cursor: 'pointer',
              }}
            >
              <IconMinimal name={mobileMenuOpen ? 'x' : 'menu'} size={16} />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 8, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              className="liquid-glass-strong"
              style={{
                maxWidth: '500px',
                margin: '0 auto',
                borderRadius: '24px',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  style={{
                    background:
                      activeSection === item.id
                        ? 'var(--accent-badge-bg)'
                        : 'transparent',
                    border: 'none',
                    borderRadius: '14px',
                    padding: '11px 16px',
                    textAlign: 'left',
                    color: 'var(--text-heading)',
                    fontSize: '0.92rem',
                    fontWeight: activeSection === item.id ? 700 : 500,
                    cursor: 'pointer',
                  }}
                >
                  {item.label}
                </button>
              ))}

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '8px',
                  marginTop: '8px',
                  paddingTop: '8px',
                  borderTop: '1px solid var(--border-glass)',
                }}
              >
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    background: 'var(--row-bg)',
                    border: '1px solid var(--border-glass)',
                    borderRadius: '12px',
                    padding: '10px 12px',
                    color: 'var(--text-heading)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}
                >
                  <IconMinimal name="instagram" size={14} />
                  Instagram
                </a>

                <button
                  onClick={() => {
                    onNavigate('produk');
                    setMobileMenuOpen(false);
                  }}
                  style={{
                    background: 'linear-gradient(180deg, #86e538 0%, #62c319 100%)',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '10px 12px',
                    color: '#041005',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Pesan Sekarang
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <style>{`
        @media (max-width: 1200px) {
          .desktop-nav button {
            padding: 6px 9px !important;
            font-size: 0.78rem !important;
          }
          .hide-md { display: none !important; }
        }
        @media (max-width: 1060px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
        @media (max-width: 640px) {
          .hide-sm { display: none !important; }
        }
      `}</style>
    </>
  );
}
