import React, { useState, useEffect, useRef } from 'react';
import { DEFAULT_WEDDING_DATA } from './constants';
import { EnvelopeOverlay } from './components/EnvelopeOverlay';
import { FloatingHearts } from './components/FloatingHearts';
import { MusicToggle } from './components/MusicToggle';
import { MajesticHero } from './components/MajesticHero';
import { MajesticCountdown } from './components/MajesticCountdown';
import { MajesticVenue } from './components/MajesticVenue';
import { MajesticSchedule } from './components/MajesticSchedule';
import { MajesticStory } from './components/MajesticStory';
import { MajesticGallery } from './components/MajesticGallery';
import { MajesticFooter } from './components/MajesticFooter';

export function App() {
  const searchParams = new URLSearchParams(window.location.search);
  const isPreview = searchParams.get('preview') === 'true';

  const [data] = useState(DEFAULT_WEDDING_DATA);
  const [open, setOpen] = useState(isPreview);
  const musicRef = useRef(null);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // Lock scroll until envelope is opened, ensure page opens at top, and update theme-color meta
  useEffect(() => {
    if (isPreview) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }

    const overflowValue = open ? '' : 'hidden';
    document.documentElement.style.overflow = overflowValue;
    document.body.style.overflow = overflowValue;

    if (open) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      });
    }

    const themeColor = open ? '#4C5A44' : data.entryColor || '#a8a28a';
    document.documentElement.style.backgroundColor = open ? '#F5F2EB' : themeColor;
    document.querySelectorAll('meta[name="theme-color"]').forEach((el) => {
      el.setAttribute('content', themeColor);
    });

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [open, isPreview, data.entryColor]);

  const entryShown = !open && !isPreview;
  const shouldPlay = !entryShown;

  return (
    <div className="min-h-screen bg-c4 text-c2 font-body relative">
      {entryShown && (
        <EnvelopeOverlay
          entryBase={data.entryBase}
          musicRef={musicRef}
          onOpen={() => setOpen(true)}
        />
      )}

      <div className={`min-h-screen ${entryShown ? 'bg-[#a8a28a]' : 'bg-c4'}`}>
        <div
          className={`min-h-screen relative transition-opacity duration-500 ${
            entryShown ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <MusicToggle src={data.musicSrc} musicRef={musicRef} />
          <FloatingHearts visible={open || isPreview} />

          <main className="overflow-hidden relative z-[1]">
            <MajesticHero data={data} shouldPlay={shouldPlay} />
            <MajesticCountdown data={data} />
            <MajesticVenue data={data} />
            <MajesticSchedule data={data} />
            <MajesticStory data={data} />
            <MajesticGallery data={data} />
            <MajesticFooter data={data} />
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
