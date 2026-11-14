import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Navigation, ExternalLink, Compass } from 'lucide-react';

export const WeddingDetailsSection = ({ data }) => {
  const {
    date = "30 · 12 · 2026",
    dateDay = "Wednesday",
    dateIso = "2026-12-30T10:30:00",
    muhurthamTime = "10:30 AM",
    venueName = "DAFFODILS Convention centre",
    venueLocation = "Kozhikode, Kerala",
    groomName = "Jerome",
    brideName = "Jomol"
  } = data;

  const [churchMapProvider, setChurchMapProvider] = useState('google');
  const [receptionMapProvider, setReceptionMapProvider] = useState('google');

  // Google Calendar helper for the entire wedding day
  const handleFullDayCalendar = (e) => {
    e.preventDefault();
    const title = `${groomName} & ${brideName}'s Wedding Celebrations`;
    const details = `Wedding Holy Qurbana at St. Francis Church, Perambra (${muhurthamTime}), followed by the Wedding Feast & Reception at ${venueName}, ${venueLocation}.`;
    const location = `St. Francis Church, Perambra & ${venueName}, ${venueLocation}`;
    
    let startIso = "20261230T050000Z";
    let endIso = "20261230T100000Z";
    if (dateIso) {
      try {
        const d = new Date(dateIso);
        const pad = (n) => String(n).padStart(2, '0');
        const startStr = `${d.getUTCFullYear()}${pad(d.getUTCMonth()+1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
        const endD = new Date(d.getTime() + 6 * 60 * 60 * 1000);
        const endStr = `${endD.getUTCFullYear()}${pad(endD.getUTCMonth()+1)}${pad(endD.getUTCDate())}T${pad(endD.getUTCHours())}${pad(endD.getUTCMinutes())}00Z`;
        startIso = startStr;
        endIso = endStr;
      } catch (err) {}
    }

    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startIso}/${endIso}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
    window.open(gCalUrl, '_blank');
  };

  // Helper for single event calendar
  const handleSingleEventCalendar = (eventTitle, eventDetails, eventLocation, startHour, durationHours) => {
    let startIso = "20261230T050000Z";
    let endIso = "20261230T080000Z";
    try {
      const d = new Date(dateIso || "2026-12-30T10:30:00");
      d.setHours(startHour, 0, 0, 0);
      const pad = (n) => String(n).padStart(2, '0');
      const startStr = `${d.getUTCFullYear()}${pad(d.getUTCMonth()+1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
      const endD = new Date(d.getTime() + durationHours * 60 * 60 * 1000);
      const endStr = `${endD.getUTCFullYear()}${pad(endD.getUTCMonth()+1)}${pad(endD.getUTCDate())}T${pad(endD.getUTCHours())}${pad(endD.getUTCMinutes())}00Z`;
      startIso = startStr;
      endIso = endStr;
    } catch (err) {}

    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle + ' — ' + groomName + ' & ' + brideName)}&dates=${startIso}/${endIso}&details=${encodeURIComponent(eventDetails)}&location=${encodeURIComponent(eventLocation)}`;
    window.open(gCalUrl, '_blank');
  };

  // Church details
  const church = {
    name: "St. Francis Church",
    title: "Wedding Holy Qurbana",
    tag: "Church Ceremony",
    time: "10:30 AM – 11:30 AM",
    location: "Perambra, Kozhikode",
    address: "HQ27+R4 Perambra, Kozhikode District, Kerala 673525",
    description: "Solemn Wedding Holy Qurbana and Nuptial Blessing, uniting Jerome & Jomol in sacred marriage under God's grace.",
    googleEmbedUrl: "https://maps.google.com/maps?q=11.5521,75.7628+(St.+Francis+Church+Perambra)&t=&z=15&ie=UTF8&iwloc=B&output=embed",
    osmEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=75.7478%2C11.5371%2C75.7778%2C11.5671&layer=mapnik&marker=11.5521%2C75.7628",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=11.5521,75.7628",
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=St.+Francis+of+Assisi+Church,+Perambra,+Kerala"
  };

  // Reception details
  const reception = {
    name: venueName,
    title: "Wedding Feast & Reception",
    tag: "Feast & Reception",
    time: "12:00 PM Onwards",
    location: venueLocation,
    address: "HQ5X+F8W River Bridge, Perambra, Kozhikode, Kerala 673525",
    description: "Join us for the grand wedding feast and reception, followed by cake cutting, music, and joyful celebrations with family and friends.",
    googleEmbedUrl: "https://maps.google.com/maps?q=11.55937,75.79857+(DAFFODILS+Convention+Centre)&t=&z=15&ie=UTF8&iwloc=B&output=embed",
    osmEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=75.78357%2C11.54437%2C75.81357%2C11.57437&layer=mapnik&marker=11.55937%2C75.79857",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=11.55937,75.79857",
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=11.55937,75.79857"
  };

  return (
    <section id="details-section" className="kayal-unified-events-section relative py-20 px-4 sm:px-6 md:px-12 bg-[#FAF7F0] overflow-hidden">
      {/* Scroll anchor aliases so existing navigation links continue working smoothly */}
      <div id="events-section" className="absolute -top-16" />
      <div id="venue-section" className="absolute -top-16" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="kayal-eyebrow text-xs tracking-[0.28em] text-[#2A4D45] font-sans font-semibold block mb-2 uppercase">
            Ceremony & Celebrations
          </p>
          <h2 className="kayal-script text-4xl sm:text-5xl md:text-6xl text-[#2C241E] mb-3 font-normal">
            Events & Venues
          </h2>

          {/* Wedding Date Hero Plaque */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-2 px-6 py-2.5 rounded-full bg-[#FCFAF7] border border-[#C5A880]/35 shadow-[0_4px_20px_-5px_rgba(42,77,69,0.08)]">
            <div className="flex items-center gap-2 text-[#2A4D45]">
              <Calendar size={17} />
              <span className="font-serif text-base sm:text-lg font-semibold text-[#2C241E]">
                {dateDay}, {date}
              </span>
            </div>
            <span className="text-[#C5A880] hidden sm:inline">•</span>
            <button
              onClick={handleFullDayCalendar}
              className="py-1 px-3.5 rounded-full text-[11px] font-sans font-semibold tracking-wider uppercase bg-[#2A4D45] text-white hover:bg-[#1f3a34] transition-all flex items-center gap-1.5 shadow-xs cursor-pointer hover:scale-105"
            >
              <Calendar size={12} />
              Add to Calendar
            </button>
          </div>

          <div className="w-16 h-0.5 bg-[#9E7D47]/40 mx-auto mt-6" />
        </div>

        {/* Side-by-side Dual Cards (Ceremony & Reception) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1: St. Francis Church */}
          <div className="bg-[#FCFAF7] rounded-3xl p-6 sm:p-8 border border-[#C5A880]/30 shadow-[0_15px_40px_-15px_rgba(42,77,69,0.12)] flex flex-col justify-between hover:shadow-[0_20px_45px_-10px_rgba(42,77,69,0.18)] transition-shadow">
            <div>
              {/* Card Header Badges */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-sans font-semibold tracking-wider uppercase bg-[#2A4D45]/10 text-[#2A4D45]">
                  {church.time}
                </span>
                <span className="font-sans text-xs text-[#9E7D47] font-semibold tracking-wider uppercase">
                  {church.tag}
                </span>
              </div>

              {/* Title & Location */}
              <h3 className="font-serif text-2xl sm:text-3xl text-[#2C241E] font-medium mb-1">
                {church.title}
              </h3>
              <p className="font-serif text-lg text-[#2A4D45] font-semibold mb-3">
                {church.name}
              </p>

              {/* Timing & Venue details */}
              <div className="space-y-2 mb-4 text-xs sm:text-sm text-[#5C5148] font-sans border-y border-[#5C5148]/10 py-3">
                <div className="flex items-center gap-2.5">
                  <Clock size={15} className="text-[#9E7D47] shrink-0" />
                  <span className="font-medium">{church.time}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin size={15} className="text-[#2A4D45] shrink-0" />
                  <span>{church.name}, {church.location}</span>
                </div>
              </div>

              {/* Description */}
              <p className="font-serif text-sm text-[#5C5148] italic leading-relaxed mb-5">
                "{church.description}"
              </p>

              {/* Interactive Map */}
              <div className="relative w-full h-60 sm:h-64 rounded-2xl overflow-hidden border border-[#5C5148]/20 shadow-inner group bg-stone-100 mb-4">
                {/* Floating Map Pin Badge */}
                <div className="absolute top-3 left-3 z-20 bg-white/95 backdrop-blur-md rounded-2xl py-1.5 px-3 border border-[#5C5148]/15 shadow-md flex items-center gap-2 max-w-[75%] pointer-events-auto">
                  <div className="w-7 h-7 rounded-full bg-[#2A4D45] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin size={14} />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="font-serif font-bold text-xs text-[#2C241E] truncate">
                      {church.name}
                    </div>
                    <div className="font-sans text-[10px] text-[#5C5148] truncate">
                      {church.location}
                    </div>
                  </div>
                </div>

                {/* Map Provider Switcher */}
                <div className="absolute top-3 right-3 z-20 flex items-center bg-white/90 backdrop-blur-md rounded-full p-0.5 border border-[#5C5148]/20 shadow-md">
                  <button
                    type="button"
                    onClick={() => setChurchMapProvider('google')}
                    className={`py-1 px-2 rounded-full text-[10px] font-sans font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      churchMapProvider === 'google'
                        ? 'bg-[#2A4D45] text-white shadow-xs'
                        : 'text-[#5C5148] hover:text-[#2C241E]'
                    }`}
                  >
                    Google
                  </button>
                  <button
                    type="button"
                    onClick={() => setChurchMapProvider('osm')}
                    className={`py-1 px-2 rounded-full text-[10px] font-sans font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      churchMapProvider === 'osm'
                        ? 'bg-[#2A4D45] text-white shadow-xs'
                        : 'text-[#5C5148] hover:text-[#2C241E]'
                    }`}
                  >
                    OpenMap
                  </button>
                </div>

                <iframe
                  key={churchMapProvider}
                  title="St Francis Church Location Map"
                  src={churchMapProvider === 'google' ? church.googleEmbedUrl : church.osmEmbedUrl}
                  className="w-full h-full border-0 filter contrast-[1.02] opacity-95 hover:opacity-100 transition-opacity"
                  loading="lazy"
                  allowFullScreen
                />
              </div>

              {/* Physical Address */}
              <div className="flex items-start gap-2.5 text-xs text-[#5C5148] font-sans mb-4">
                <Compass size={15} className="text-[#2A4D45] mt-0.5 shrink-0" />
                <span>{church.address}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#5C5148]/15">
              <a
                href={church.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-full bg-[#2A4D45] text-white hover:bg-[#1f3a34] transition-all flex items-center justify-center gap-1.5 text-xs font-sans font-semibold tracking-wider uppercase shadow-sm cursor-pointer hover:scale-[1.02]"
              >
                <Navigation size={13} />
                Get Directions
              </a>
              <a
                href={church.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3.5 rounded-full border border-[#5C5148]/25 bg-white text-[#2C241E] hover:border-[#2A4D45] hover:text-[#2A4D45] transition-all flex items-center justify-center gap-1.5 text-xs font-sans font-semibold tracking-wider uppercase shadow-xs cursor-pointer hover:scale-[1.02]"
              >
                <span>View Map</span>
                <ExternalLink size={12} className="opacity-70" />
              </a>
              <button
                onClick={() => handleSingleEventCalendar(church.title, church.description, church.address, 10, 2)}
                className="p-2.5 rounded-full border border-[#5C5148]/25 bg-white text-[#2C241E] hover:border-[#2A4D45] hover:text-[#2A4D45] transition-all flex items-center justify-center shadow-xs cursor-pointer hover:scale-[1.02]"
                title="Add Ceremony to Calendar"
              >
                <Calendar size={14} />
              </button>
            </div>
          </div>

          {/* Card 2: DAFFODILS Convention Centre */}
          <div className="bg-[#FCFAF7] rounded-3xl p-6 sm:p-8 border border-[#C5A880]/30 shadow-[0_15px_40px_-15px_rgba(42,77,69,0.12)] flex flex-col justify-between hover:shadow-[0_20px_45px_-10px_rgba(42,77,69,0.18)] transition-shadow">
            <div>
              {/* Card Header Badges */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-sans font-semibold tracking-wider uppercase bg-[#9E7D47]/15 text-[#9E7D47]">
                  {reception.time}
                </span>
                <span className="font-sans text-xs text-[#2A4D45] font-semibold tracking-wider uppercase">
                  {reception.tag}
                </span>
              </div>

              {/* Title & Location */}
              <h3 className="font-serif text-2xl sm:text-3xl text-[#2C241E] font-medium mb-1">
                {reception.title}
              </h3>
              <p className="font-serif text-lg text-[#2A4D45] font-semibold mb-3">
                {reception.name}
              </p>

              {/* Timing & Venue details */}
              <div className="space-y-2 mb-4 text-xs sm:text-sm text-[#5C5148] font-sans border-y border-[#5C5148]/10 py-3">
                <div className="flex items-center gap-2.5">
                  <Clock size={15} className="text-[#9E7D47] shrink-0" />
                  <span className="font-medium">{reception.time}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin size={15} className="text-[#2A4D45] shrink-0" />
                  <span>{reception.name}, {reception.location}</span>
                </div>
              </div>

              {/* Description */}
              <p className="font-serif text-sm text-[#5C5148] italic leading-relaxed mb-5">
                "{reception.description}"
              </p>

              {/* Interactive Map */}
              <div className="relative w-full h-60 sm:h-64 rounded-2xl overflow-hidden border border-[#5C5148]/20 shadow-inner group bg-stone-100 mb-4">
                {/* Floating Map Pin Badge */}
                <div className="absolute top-3 left-3 z-20 bg-white/95 backdrop-blur-md rounded-2xl py-1.5 px-3 border border-[#5C5148]/15 shadow-md flex items-center gap-2 max-w-[75%] pointer-events-auto">
                  <div className="w-7 h-7 rounded-full bg-[#9E7D47] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin size={14} />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="font-serif font-bold text-xs text-[#2C241E] truncate">
                      {reception.name}
                    </div>
                    <div className="font-sans text-[10px] text-[#5C5148] truncate">
                      River Bridge, Perambra
                    </div>
                  </div>
                </div>

                {/* Map Provider Switcher */}
                <div className="absolute top-3 right-3 z-20 flex items-center bg-white/90 backdrop-blur-md rounded-full p-0.5 border border-[#5C5148]/20 shadow-md">
                  <button
                    type="button"
                    onClick={() => setReceptionMapProvider('google')}
                    className={`py-1 px-2 rounded-full text-[10px] font-sans font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      receptionMapProvider === 'google'
                        ? 'bg-[#9E7D47] text-white shadow-xs'
                        : 'text-[#5C5148] hover:text-[#2C241E]'
                    }`}
                  >
                    Google
                  </button>
                  <button
                    type="button"
                    onClick={() => setReceptionMapProvider('osm')}
                    className={`py-1 px-2 rounded-full text-[10px] font-sans font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      receptionMapProvider === 'osm'
                        ? 'bg-[#9E7D47] text-white shadow-xs'
                        : 'text-[#5C5148] hover:text-[#2C241E]'
                    }`}
                  >
                    OpenMap
                  </button>
                </div>

                <iframe
                  key={receptionMapProvider}
                  title="Daffodils Convention Centre Location Map"
                  src={receptionMapProvider === 'google' ? reception.googleEmbedUrl : reception.osmEmbedUrl}
                  className="w-full h-full border-0 filter contrast-[1.02] opacity-95 hover:opacity-100 transition-opacity"
                  loading="lazy"
                  allowFullScreen
                />
              </div>

              {/* Physical Address */}
              <div className="flex items-start gap-2.5 text-xs text-[#5C5148] font-sans mb-4">
                <Compass size={15} className="text-[#9E7D47] mt-0.5 shrink-0" />
                <span>{reception.address}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#5C5148]/15">
              <a
                href={reception.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-full bg-[#2A4D45] text-white hover:bg-[#1f3a34] transition-all flex items-center justify-center gap-1.5 text-xs font-sans font-semibold tracking-wider uppercase shadow-sm cursor-pointer hover:scale-[1.02]"
              >
                <Navigation size={13} />
                Get Directions
              </a>
              <a
                href={reception.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3.5 rounded-full border border-[#5C5148]/25 bg-white text-[#2C241E] hover:border-[#2A4D45] hover:text-[#2A4D45] transition-all flex items-center justify-center gap-1.5 text-xs font-sans font-semibold tracking-wider uppercase shadow-xs cursor-pointer hover:scale-[1.02]"
              >
                <span>View Map</span>
                <ExternalLink size={12} className="opacity-70" />
              </a>
              <button
                onClick={() => handleSingleEventCalendar(reception.title, reception.description, reception.address, 12, 4)}
                className="p-2.5 rounded-full border border-[#5C5148]/25 bg-white text-[#2C241E] hover:border-[#2A4D45] hover:text-[#2A4D45] transition-all flex items-center justify-center shadow-xs cursor-pointer hover:scale-[1.02]"
                title="Add Reception to Calendar"
              >
                <Calendar size={14} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
