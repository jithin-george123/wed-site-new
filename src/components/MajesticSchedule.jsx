import React from 'react';
import { motion } from 'framer-motion';
import { MAJESTIC_ASSETS, MAJESTIC_EASE, Reveal } from './Reveal';
import { getAssetUrl } from '../utils/assets';

export const MajesticSchedule = ({ data }) => {
  const items = data.scheduleItems || [];
  if (!items.length) return null;

  return (
    <section className="relative overflow-hidden py-20 px-6 bg-c4">
      <img
        src={getAssetUrl(`${MAJESTIC_ASSETS}/texture.jpg`)}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <Reveal className="relative max-w-md mx-auto">
        <motion.img
          src={getAssetUrl(`${MAJESTIC_ASSETS}/flower-vase.png`)}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 0.95, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: MAJESTIC_EASE }}
          className="absolute -right-8 -bottom-4 z-[5] w-32 md:w-28 pointer-events-none"
        />

        <div className="relative overflow-hidden rounded-t-full">
          <img
            src={getAssetUrl(`${MAJESTIC_ASSETS}/bg.png`)}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/30" />

          <div className="relative z-10 px-8 pt-24 pb-16 text-center">
            <p className="font-body text-xs tracking-[0.4em] uppercase text-c6/70 mb-3">
              {data.scheduleTitle || 'Wedding Day'}
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-c6 tracking-wide mb-14">
              {data.scheduleSubtitle || 'Wednesday, 30 December 2026'}
            </h2>

            <div>
              {items.map((item, idx) => (
                <motion.div
                  key={item.id || idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.12 * idx, ease: MAJESTIC_EASE }}
                  className="flex flex-col items-center"
                >
                  {idx > 0 && <span className="h-10 w-px bg-c6/25 my-3" />}
                  {item.time && (
                    <span
                      className="font-body text-xs font-medium tracking-[0.3em] uppercase mb-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
                      style={{ color: '#EBD6A7' }}
                    >
                      {item.time}
                    </span>
                  )}
                  <h3 className="font-display text-xl text-c6">{item.title}</h3>
                  {item.description && (
                    <p className="whitespace-pre-line font-body font-light text-base text-c6/70 mt-1 max-w-60">
                      {item.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>

            <span className="mt-12 mx-auto block h-1.5 w-1.5 rotate-45 bg-c9" />
          </div>
        </div>
      </Reveal>
    </section>
  );
};
