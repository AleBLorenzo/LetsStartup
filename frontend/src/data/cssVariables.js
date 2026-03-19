// Extracted CSS variables as JS constants for programmatic access

export const colors = {
  slate950: '#020617',
  slate900: '#0f172a',
  slate800: '#1e293b',
  slate700: '#334155',
  slate400: '#94a3b8',
  slate200: '#e2e8f0',
  slate100: '#f1f5f9',
  slate50: '#f8fafc',
  cyanGlow: '#22d3ee',
  cyanDeep: '#0891b2',
  orangeCta: '#f97316',
  orangeHover: '#ea580c',
  violetAccent: '#a855f7',
};

export const fonts = {
  display: "'Syne', sans-serif",
  body: "'DM Sans', sans-serif",
};

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
};

export const spacing = {
  sectionPadding: 'clamp(4rem, 10vw, 8rem)',
  containerWidth: 'min(90%, 1400px)',
};

export const transitions = {
  easeOutExpo: 'cubic-bezier(0.16, 1, 0.3, 1)',
  easeSpring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  fast: '200ms',
  normal: '400ms',
  slow: '800ms',
};

export const effects = {
  blurSm: '8px',
  blurMd: '16px',
  blurLg: '32px',
  shadowGlow: '0 0 40px rgba(34, 211, 238, 0.3)',
  shadowCard: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
};
