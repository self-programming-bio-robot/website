import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: 'Sheeping In',
  description: 'Count sheep, herd them over the fence and fill the Dream Jar before the alarm rings.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#1a1438',
};

// The game is a prebuilt Vite bundle in public/games/sheeping-in (built from the
// `dreams` project). It uses relative asset paths, so it is served from its own
// index.html and embedded here full screen.
export default function SheepingInPage() {
  return (
    <iframe
      src="/games/sheeping-in/index.html"
      title="Sheeping In"
      allow="autoplay; fullscreen"
      allowFullScreen
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        border: 0,
        background: '#1a1438',
      }}
    />
  );
}
