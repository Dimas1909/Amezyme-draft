import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { DEFAULT_SITE_DATA } from './data/defaultSiteData';
import LiquidShaderCanvas from './components/LiquidShaderCanvas';
import AppleNavbar from './components/AppleNavbar';
import HeroAppleStage from './components/HeroAppleStage';
import Story3DTheater from './components/Story3DTheater';
import ProductConfigurator3D from './components/ProductConfigurator3D';
import ComparisonAndCalculator from './components/ComparisonAndCalculator';
import TestimoniSection from './components/TestimoniSection';
import FaqAndContactSection from './components/FaqAndContactSection';
import OrderCartDrawer from './components/OrderCartDrawer';
import { playSoftPop, playSuccessChime } from './utils/soundEffects';

const COLOR_MODE_KEY = 'amezyme_color_mode_v3';

export default function App() {
  const [colorMode, setColorMode] = useState(() => {
    try {
      const saved = localStorage.getItem(COLOR_MODE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore
    }
    return DEFAULT_SITE_DATA.theme.colorMode || 'dark';
  });

  const [activeSection, setActiveSection] = useState('ikhtisar');
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(1); // Default 1000 ml (Terlaris)
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const lenisRef = useRef(null);

  const siteData = DEFAULT_SITE_DATA;
  const depthMultiplier = 1.0;

  // Sync Light/Dark mode & fixed Liquid Glass / 3D settings
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-color-mode', colorMode);
    root.style.setProperty('--glass-intensity', '0.85');
    root.style.setProperty('--depth-3d', '1');
    try {
      localStorage.setItem(COLOR_MODE_KEY, colorMode);
    } catch {
      // ignore
    }
  }, [colorMode]);

  // Global Minimalist Smooth Pop Sound Listener on Interactive Clicks
  useEffect(() => {
    const handleGlobalClick = (e) => {
      const clickable = e.target.closest('button, a, select, .hero-product-monolith');
      if (clickable) {
        playSoftPop(1);
      }
    };
    document.addEventListener('click', handleGlobalClick, { passive: true });
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  // Smooth inertial scroll (Lenis)
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.088,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Section Spy
  useEffect(() => {
    const ids = [
      'ikhtisar',
      'cerita',
      'produk',
      'keunggulan',
      'kalkulator',
      'testimoni',
      'kontak',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0.02 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleColorMode = () => {
    setColorMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Cart Actions
  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.findIndex(
        (x) => x.productId === item.productId && x.size === item.size
      );
      if (existing > -1) {
        const copy = [...prev];
        copy[existing] = { ...copy[existing], qty: copy[existing].qty + 1 };
        return copy;
      }
      return [...prev, { ...item, qty: 1 }];
    });
    playSuccessChime();
    setCartOpen(true);
  };

  const handleUpdateCartQty = (productId, size, nextQty) => {
    setCart((prev) => {
      if (nextQty <= 0) {
        return prev.filter((x) => !(x.productId === productId && x.size === size));
      }
      return prev.map((x) =>
        x.productId === productId && x.size === size ? { ...x, qty: nextQty } : x
      );
    });
  };

  const totalCartItems = cart.reduce((acc, x) => acc + x.qty, 0);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Ambient WebGL Emerald Dewata Shader */}
      <LiquidShaderCanvas colorMode={colorMode} />

      {/* Top Apple-Style Morphing Liquid Glass Navigation */}
      <AppleNavbar
        brand={siteData.brand}
        instagramUrl={siteData.contact.instagramUrl}
        colorMode={colorMode}
        onToggleColorMode={toggleColorMode}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        cartCount={totalCartItems}
        onOpenCart={() => setCartOpen(true)}
      />

      <main style={{ position: 'relative', zIndex: 2 }}>
        <HeroAppleStage
          data={siteData}
          onNavigate={handleNavigate}
          onQuickSelectSize={(sIdx) => setSelectedSizeIdx(sIdx)}
          depthMultiplier={depthMultiplier}
        />

        <Story3DTheater
          storyStages={siteData.storyStages}
          bentoHighlights={siteData.bentoHighlights}
          depthMultiplier={depthMultiplier}
        />

        <ProductConfigurator3D
          products={siteData.products}
          selectedSizeIdx={selectedSizeIdx}
          onSelectSizeIdx={setSelectedSizeIdx}
          onAddToCart={handleAddToCart}
          depthMultiplier={depthMultiplier}
        />

        <ComparisonAndCalculator
          comparison={siteData.comparison}
          calculator={siteData.calculator}
          depthMultiplier={depthMultiplier}
        />

        <TestimoniSection
          testimonials={siteData.testimonials}
          depthMultiplier={depthMultiplier}
        />

        <FaqAndContactSection
          brand={siteData.brand}
          colorMode={colorMode}
          faqs={siteData.faqs}
          contact={siteData.contact}
          depthMultiplier={depthMultiplier}
        />
      </main>

      {/* Order Drawer with Gojek/Pickup Tabs + Liquid Glass Receipt Generator */}
      <OrderCartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateCartQty}
        onClearCart={() => setCart([])}
        deliveryOptions={siteData.deliveryOptions}
        contact={siteData.contact}
      />
    </div>
  );
}
