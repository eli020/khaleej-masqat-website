import React from 'react';

export const KMLogo = ({ size = 28 }) => (
  <img
    src="/assets/logo-96.png"
    srcSet="/assets/logo-96.png 1x, /assets/logo-512.png 4x"
    alt="Khaleej Masqat"
    width={size}
    height={size}
    style={{ display: "block", objectFit: "contain" }}
  />
);

const Icon = ({ children, size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    {children}
  </svg>
);

export const IconWrench = () => (
  <Icon>
    <path d="M22.5 4.5a5.5 5.5 0 0 0-7 6.8L4.8 22a2 2 0 0 0 2.8 2.8L18.3 14a5.5 5.5 0 0 0 6.8-7l-3.4 3.4-2.5-.7-.7-2.5L22.5 4.5z" />
  </Icon>
);
export const IconHammer = () => (
  <Icon>
    <path d="M14 5l8 3v6l-8-3z" />
    <path d="M14 11L4 21a2 2 0 1 0 2.8 2.8L17 14" />
  </Icon>
);
export const IconDrill = () => (
  <Icon>
    <rect x="3" y="11" width="14" height="8" rx="2" />
    <path d="M17 13h4v4h-4" />
    <path d="M8 19v5" />
    <path d="M12 19v5" />
    <path d="M21 15h6" />
  </Icon>
);
export const IconRuler = () => (
  <Icon>
    <rect x="3" y="11" width="26" height="10" rx="1.5" transform="rotate(-25 16 16)" />
    <path d="M9 13l1 2M13 11l1 2M17 9l1 2M21 7l1 2" />
  </Icon>
);
export const IconSaw = () => (
  <Icon>
    <path d="M3 20l4-4 3 3 3-3 3 3 3-3 3 3 3-3" />
    <path d="M22 17l5 5-3 3-5-5" />
  </Icon>
);
export const IconHelmet = () => (
  <Icon>
    <path d="M5 22c0-6 5-10 11-10s11 4 11 10" />
    <path d="M3 22h26" />
    <path d="M14 12V6h4v6" />
  </Icon>
);
export const IconPipe = () => (
  <Icon>
    <path d="M4 12h8a4 4 0 0 1 4 4v4" />
    <path d="M20 16h8" />
    <rect x="2" y="9" width="4" height="6" />
    <rect x="14" y="18" width="4" height="6" />
  </Icon>
);
export const IconScrewdriver = () => (
  <Icon>
    <path d="M3 21l8-8" />
    <path d="M11 13l4-4 6 6-4 4z" />
    <path d="M21 9l4-4-2-2-4 4" />
  </Icon>
);
export const IconBolt = () => (
  <Icon>
    <polygon points="9,16 16,3 16,12 23,12 16,29 16,20 9,20" />
  </Icon>
);

export const IconPhone = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
);
export const IconMail = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></svg>
);
export const IconPin = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
);
export const IconClock = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
);

export const IconMoon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
);
export const IconSun = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
);

const ProductPhoto = ({ src, alt }) => (
  <img src={src} alt={alt} loading="lazy" className="product-photo-img" />
);
export const ProductHero = () => <ProductPhoto src="/assets/products/adjustable-wrench.png" alt="Adjustable wrench" />;
export const ProductDrill = () => <ProductPhoto src="/assets/products/hand-drill.png" alt="Cordless drill" />;
export const ProductHammer = () => <ProductPhoto src="/assets/products/claw-hammer.png" alt="Claw hammer" />;
export const ProductWrenchSet = () => <ProductPhoto src="/assets/products/combination-spanner-set.png" alt="Combination spanner set" />;
export const ProductMeasure = () => <ProductPhoto src="/assets/products/tape-measure.png" alt="Tape measure" />;
export const ProductDrillTile = () => <ProductPhoto src="/assets/products/hand-drill-cutout.png" alt="Cordless drill" />;
export const ProductKits = () => <ProductPhoto src="/assets/products/site-ready-kits-cutout.png" alt="Site-ready tool kits" />;
export const ProductScrewdriver = () => <ProductPhoto src="/assets/products/screwdriver-set.png" alt="Screwdriver set" />;
export const ProductLaserLevel = () => <ProductPhoto src="/assets/products/laser-level.png" alt="Laser level" />;

export const ProductSafety = () => (
  <svg viewBox="0 0 280 200" width="80%" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 130 C60 90 100 70 140 70 C180 70 220 90 220 130 L220 145 L60 145 Z" fill="#FFD60A" />
    <rect x="50" y="140" width="180" height="14" rx="3" fill="#0A2C5C" />
    <rect x="125" y="62" width="30" height="12" rx="3" fill="#0A2C5C" />
  </svg>
);

export const HeroIllustration = () => {
  const videoRef = React.useRef(null);
  React.useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.volume = 0;
    }
  }, []);
  return (
    <div style={{ maxWidth: 960, margin: "0 auto", position: "relative" }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(closest-side, rgba(0,113,227,0.16), transparent 70%)",
        transform: "translateY(20%) scale(1.1)",
        pointerEvents: "none",
      }} />
      <video
        ref={videoRef}
        src="/assets/hero.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        controls={false}
        style={{ position: "relative", display: "block", margin: "0 auto", maxWidth: "100%", height: "auto", borderRadius: 18, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.18))" }}
      />
    </div>
  );
};
