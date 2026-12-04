import React from 'react';
import { motion } from 'framer-motion';
import { MAJESTIC_ASSETS, MAJESTIC_EASE, Reveal } from './Reveal';
import { getAssetUrl } from '../utils/assets';

export const MajesticStory = ({ data }) => {
  const items = data.storyItems || [];
  if (!items.length) return null;

  const isSingle = items.length === 1;

  return (
    <section className="py-20 px-6 bg-c4 relative overflow-hidden">
      <div className="relative max-w-2xl mx-auto">
        <Reveal className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-c1 mb-3">
            {data.storySectionSubtitle || 'How it all began'}
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-c0 tracking-wide">
            {data.storySectionTitle || 'Our Love Story'}
          </h2>
        </Reveal>

        <motion.img
          src={getAssetUrl(`${MAJESTIC_ASSETS}/branch.png`)}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 0.9, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15, ease: MAJESTIC_EASE }}
          className="pointer-events-none absolute top-12 -right-8 -rotate-90 w-36 md:w-44 md:-top-8 md:-right-10"
        />

        <div className="relative">
          {!isSingle && (
            <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-c8" />
          )}

          {items.map((item, idx) => (
            <motion.div
              key={item.id || idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, delay: 0.1, ease: MAJESTIC_EASE }}
              className={`relative flex items-center mb-14 last:mb-0 ${
                isSingle
                  ? 'flex-col gap-6'
                  : idx % 2 === 0
                  ? 'flex-row'
                  : 'flex-row-reverse'
              }`}
            >
              {isSingle && <div className="h-2 w-2 rotate-45 bg-c9" />}

              <div
                className={
                  isSingle
                    ? 'w-full max-w-md text-center'
                    : `w-[calc(50%-1rem)] md:w-5/12 ${
                        idx % 2 === 0 ? 'text-right' : 'text-left'
                      }`
                }
              >
                {item.date && (
                  <span className="font-body text-xs tracking-[0.2em] md:tracking-[0.3em] uppercase text-c9">
                    {item.date}
                  </span>
                )}
                <h3 className="font-display text-lg md:text-xl text-c7 mt-2 mb-2 break-words">
                  {item.title}
                </h3>
                <p className="whitespace-pre-line text-base text-c3 font-body font-light leading-relaxed">
                  {item.description}
                </p>
              </div>

              {!isSingle && (
                <>
                  <div className="absolute left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 bg-c9 z-10" />
                  <div className="w-[calc(50%-1rem)] md:w-5/12" />
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
