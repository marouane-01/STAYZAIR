import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ── Shared CSP sources used by both dev and preview ────────────────────────
const IMG_SRC = [
  "'self'",
  'data:',
  'blob:',
  'https://images.unsplash.com',
  // OpenStreetMap tile servers used by react-leaflet
  'https://*.tile.openstreetmap.org',
].join(' ');

// Production CSP — tight, no 'unsafe-eval'
const PROD_CSP = [
  "default-src 'self'",
  // Vite production build emits only <script type="module" src="..."> — no inline JS
  "script-src 'self'",
  // Framer Motion and AOS apply animations via inline style attributes
  "style-src 'self' 'unsafe-inline'",
  `img-src ${IMG_SRC}`,
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src blob:",          // Leaflet may spin up a worker for heavy tile ops
  "frame-src 'none'",
  "frame-ancestors 'none'",   // redundant with X-Frame-Options but belt-and-braces
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join('; ');

// Development CSP — relaxed to allow Vite HMR websocket + esbuild eval
const DEV_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  `img-src ${IMG_SRC}`,
  "font-src 'self'",
  "connect-src 'self' ws: wss: http://localhost:* https://localhost:*",
  "worker-src blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

// Shared hardening headers (identical in dev and prod)
const HARDENING = {
  'X-Frame-Options':           'DENY',
  'X-Content-Type-Options':    'nosniff',
  'Referrer-Policy':           'strict-origin-when-cross-origin',
  'Permissions-Policy':        'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],

  build: {
    chunkSizeWarningLimit: 1000,
  },

  // Headers served by `vite dev` (HMR-friendly)
  server: {
    headers: {
      'Content-Security-Policy': DEV_CSP,
      ...HARDENING,
    },
  },

  // Headers served by `vite preview` (production-equivalent, no HSTS — preview is HTTP)
  preview: {
    headers: {
      'Content-Security-Policy': PROD_CSP,
      ...HARDENING,
    },
  },
})
