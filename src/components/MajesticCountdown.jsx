import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MAJESTIC_ASSETS, MAJESTIC_EASE, Reveal } from './Reveal';
import { getAssetUrl } from '../utils/assets';

export const MajesticCountdown = ({ data }) => {
  const targetIso = data.dateIso || '2026-12-30T10:30:00';
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = new Date(targetIso).getTime() - Date.now();
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff / 3600000) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [targetIso]);

  const pad = (n) => String(n).padStart(2, '0');
  const blocks = [
    { unit: 'days', value: timeLeft.days, label: timeLeft.days === 1 ? 'DAY' : 'DAYS' },
    { unit: 'hours', value: timeLeft.hours, label: timeLeft.hours === 1 ? 'HOUR' : 'HOURS' },
    { unit: 'minutes', value: timeLeft.minutes, label: timeLeft.minutes === 1 ? 'MINUTE' : 'MINUTES' },
    { unit: 'seconds', value: timeLeft.seconds, label: timeLeft.seconds === 1 ? 'SECOND' : 'SECONDS' },
  ];

  return (
    <section className="relative overflow-hidden py-20 px-4 bg-c4">
      <img
        src={getAssetUrl(`${MAJESTIC_ASSETS}/texture.jpg`)}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover -scale-y-100"
      />
      <Reveal className="relative max-w-sm mx-auto">
        <motion.img
          src={getAssetUrl(`${MAJESTIC_ASSETS}/branch.png`)}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 0.9, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15, ease: MAJESTIC_EASE }}
          className="pointer-events-none absolute -bottom-12 -right-8 -rotate-90 w-36 md:w-40 md:-top-14 md:-right-14"
        />

        <div className="border border-c9/50 p-1.5">
          <div className="border border-c8 px-4 py-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl text-c0 tracking-wide mb-3">
              Countdown
            </h2>
            <p className="font-body text-xs text-c1 tracking-[0.4em] uppercase mb-10">
              To the most special day of our lives
            </p>

            <div className="grid grid-cols-4">
              {blocks.map((item, idx) => (
                <div
                  key={item.unit}
                  className={`flex flex-col items-center gap-2 py-1 ${
                    idx < blocks.length - 1 ? 'border-r border-c8' : ''
                  }`}
                >
                  <span className="font-display text-3xl text-c7 leading-none tabular-nums">
                    {pad(item.value)}
                  </span>
                  <span className="font-body text-[9px] text-c3 tracking-[0.2em] uppercase">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <span className="mt-10 mx-auto block h-1.5 w-1.5 rotate-45 bg-c9" />
          </div>
        </div>
      </Reveal>
    </section>
  );
};
