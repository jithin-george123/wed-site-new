import React, { useState } from 'react';
import { ExternalLink, CalendarPlus } from 'lucide-react';
import { Reveal } from './Reveal';

const BUTTON_STYLES =
  'inline-flex h-[2.625rem] w-full cursor-pointer items-center justify-center whitespace-nowrap border border-c0 bg-transparent px-4 font-body text-xs font-medium uppercase tracking-[0.25em] text-c0 transition-colors duration-300 hover:bg-c0 hover:text-c6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-c0 focus-visible:ring-offset-2 focus-visible:ring-offset-c4';

export const MajesticVenue = ({ data }) => {
  const venues = data.venues || [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [mapProvider, setMapProvider] = useState('google');

  if (!venues.length) return null;
  const venue = venues[selectedIdx] || venues[0];

  const handleAddToCalendar = () => {
    const title = `${data.groomName || 'Jerome'} & ${data.brideName || 'Jomol'} — ${venue.name}`;
    const location = `${venue.name}, ${venue.locality}`;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      location,
      details: venue.calendarDetails || '',
    });
    if (venue.calendarStart && venue.calendarEnd) {
      params.set('dates', `${venue.calendarStart}/${venue.calendarEnd}`);
    }
    window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, '_blank', 'noopener');
  };

  return (
    <section className="py-20 px-6 bg-c4 relative overflow-hidden">
      <div className="relative max-w-lg mx-auto">
        <Reveal className="text-center mb-10">
          <h2 className="font-display text-3xl md:text-4xl text-c0 tracking-wide mb-3">
            The Venue
          </h2>
          <p className="font-body text-xs tracking-[0.4em] uppercase text-c1">
            Where we&apos;ll celebrate our love
          </p>
        </Reveal>

        {venues.length > 1 && (
          <Reveal delay={0.08} className="flex items-center justify-center gap-2 mb-8">
            {venues.map((v, i) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedIdx(i)}
                className={`cursor-pointer px-4 py-2 font-body text-[10px] uppercase tracking-[0.25em] border transition-colors duration-300 ${
                  selectedIdx === i
                    ? 'border-c0 bg-c0 text-c6'
                    : 'border-c8 bg-transparent text-c3 hover:border-c0 hover:text-c0'
                }`}
              >
                {v.tabLabel}
              </button>
            ))}
          </Reveal>
        )}

        <Reveal delay={0.15} className="relative max-w-sm mx-auto">
          <div className="relative overflow-hidden rounded-t-full border border-c8 bg-c5">
            {/* Subtle map provider switcher */}
            <div className="absolute bottom-3 right-3 z-10 flex items-center bg-c4/90 backdrop-blur-sm border border-c8 p-0.5">
              <button
                type="button"
                onClick={() => setMapProvider('google')}
                className={`px-2 py-1 text-[9px] font-body uppercase tracking-[0.18em] cursor-pointer transition-colors ${
                  mapProvider === 'google' ? 'bg-c0 text-c6' : 'text-c3 hover:text-c0'
                }`}
              >
                Google
              </button>
              <button
                type="button"
                onClick={() => setMapProvider('osm')}
                className={`px-2 py-1 text-[9px] font-body uppercase tracking-[0.18em] cursor-pointer transition-colors ${
                  mapProvider === 'osm' ? 'bg-c0 text-c6' : 'text-c3 hover:text-c0'
                }`}
              >
                Map
              </button>
            </div>

            <iframe
              key={`${venue.id}-${mapProvider}`}
              src={mapProvider === 'google' ? venue.googleEmbedUrl : venue.osmEmbedUrl}
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              tabIndex={-1}
              referrerPolicy="no-referrer-when-downgrade"
              title={`${venue.name} Location`}
              className="w-full block"
            />
          </div>

          <div className="text-center pt-8 pb-6">
            {venue.name && (
              <h3 className="font-display text-2xl text-c7 mb-2">{venue.name}</h3>
            )}
            {venue.when && (
              <p className="font-body text-xs font-light tracking-[0.3em] uppercase text-c2 mb-2">
                {venue.when}
              </p>
            )}
            {venue.streetAddress && (
              <p className="font-body font-light text-c2">{venue.streetAddress}</p>
            )}
            {venue.locality && (
              <p className="font-body font-light text-c3 text-base">{venue.locality}</p>
            )}
          </div>

          <div className="space-y-3">
            <button
              type="button"
              className={BUTTON_STYLES}
              onClick={() => window.open(venue.directionsUrl || venue.googleMapsUrl, '_blank', 'noopener')}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Get Directions
            </button>
            <button
              type="button"
              className={BUTTON_STYLES}
              onClick={handleAddToCalendar}
            >
              <CalendarPlus className="w-4 h-4 mr-2" />
              Add to Calendar
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
