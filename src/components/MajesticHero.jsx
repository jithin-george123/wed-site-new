import React from 'react';
import { motion } from 'framer-motion';
import { MAJESTIC_ASSETS, MAJESTIC_EASE } from './Reveal';
import { getAssetUrl } from '../utils/assets';

const GARLANDS = [
  {
    wrapper: 'top-[-60vw] left-[-16vw] w-[64vw] md:top-[-24vw] md:left-[-6vw] md:w-[30vw]',
    scaleX: -1,
    rotate: 92,
    delay: 0.2,
    swayDelay: 1.4,
    swayDuration: 9,
  },
  {
    wrapper: 'hidden md:block md:top-[-26.5vw] md:left-[28vw] md:w-[30vw] lg:top-[-26vw] lg:w-[29vw]',
    scaleX: 1,
    rotate: 88,
    delay: 0.45,
    swayDelay: 2.6,
    swayDuration: 11,
  },
  {
    wrapper: 'top-[-62vw] right-[-14vw] w-[62vw] md:top-[-24.5vw] md:right-[-7vw] md:w-[30vw]',
    scaleX: 1,
    rotate: 91.5,
    delay: 0.35,
    swayDelay: 0.6,
    swayDuration: 10,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { delay, duration: 1.1, ease: MAJESTIC_EASE },
  }),
};

const settleText = {
  hidden: { opacity: 0, y: 14, letterSpacing: '0.24em' },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    letterSpacing: '0.04em',
    transition: { delay, duration: 1.7, ease: MAJESTIC_EASE },
  }),
};

const drawLine = {
  hidden: { scaleX: 0 },
  visible: (delay) => ({
    scaleX: 1,
    transition: { delay, duration: 1, ease: MAJESTIC_EASE },
  }),
};

const longestWordLength = (...items) =>
  Math.max(0, ...items.flatMap((item) => (item ?? '').split(/\s+/).map((w) => w.length)));

const nameLines = (name) => {
  const words = (name || '').split(/\s+/).filter(Boolean);
  if (words.length <= 2) return words;
  const maxLen = Math.max(13, longestWordLength(name));
  return words.reduce((acc, word) => {
    const last = acc[acc.length - 1];
    if (last && last.length + 1 + word.length <= maxLen) {
      acc[acc.length - 1] = `${last} ${word}`;
    } else {
      acc.push(word);
    }
    return acc;
  }, []);
};

const getNameSizeClass = (lines) => {
  const maxLen = Math.max(0, ...lines.map((l) => l.length));
  if (maxLen <= 8) return 'text-[min(2rem,var(--name-fit))] md:text-[min(3.75rem,var(--name-fit))]';
  if (maxLen <= 10) return 'text-[min(1.875rem,var(--name-fit))] md:text-[min(3.75rem,var(--name-fit))]';
  if (maxLen <= 12) return 'text-[min(1.75rem,var(--name-fit))] md:text-[min(3rem,var(--name-fit))]';
  return 'text-[min(1.5rem,var(--name-fit))] md:text-[min(1.875rem,var(--name-fit))]';
};

const SettlingName = ({ lines, start, className }) => (
  <motion.h1
    variants={settleText}
    custom={start}
    className={`flex flex-col items-center font-display leading-tight text-c7 ${className}`}
  >
    {lines.map((line, i) => (
      <span key={i} className="whitespace-nowrap">
        {line}
      </span>
    ))}
  </motion.h1>
);

export const MajesticHero = ({ data, shouldPlay }) => {
  const name1 = data.groomName || 'Jerome';
  const name2 = data.brideName || 'Jomol';
  const firstLine = data.heroFirstLine || 'We joyfully invite you';
  const secondLine = data.heroSecondLine || 'to our wedding';
  const formattedDate = data.date || '30 December 2026';
  const venueLine = data.heroVenueLine || 'DAFFODILS Convention centre · Kozhikode';

  const lines1 = nameLines(name1);
  const lines2 = name2 ? nameLines(name2) : [];
  const sizeClass = getNameSizeClass([...lines1, ...lines2]);
  const dividerStart = name2 ? 4.6 : 3.9;
  const totalLines = Math.max(1, lines1.length + lines2.length);

  return (
    <section className="relative flex h-screen min-h-screen items-center justify-center bg-c4 overflow-hidden [--lamp-w:min(10rem,17svh)] [--table-h:min(61.6vw,27svh)]">
      {/* Linen texture background */}
      <motion.div
        className="absolute inset-0 z-[1]"
        initial={{ scale: 1.05 }}
        animate={shouldPlay ? { scale: 1 } : { scale: 1.05 }}
        transition={{ duration: 3.5, ease: MAJESTIC_EASE }}
      >
        <img
          src={getAssetUrl(`${MAJESTIC_ASSETS}/texture.jpg`)}
          alt="Linen background"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Soft central glow */}
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 z-[2] aspect-square w-[130vmin] rounded-full bg-[radial-gradient(circle,rgba(255,252,240,0.85)_0%,rgba(255,252,240,0)_65%)]"
        initial={{ opacity: 0, x: '-50%', y: '-50%' }}
        animate={
          shouldPlay
            ? { opacity: [0.35, 0.65, 0.35], scale: [1, 1.04, 1], x: '-50%', y: '-50%' }
            : { opacity: 0, x: '-50%', y: '-50%' }
        }
        transition={{ delay: 2, duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Swaying eucalyptus garlands */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] translate-y-[clamp(-4rem,calc(5svh-85px),0px)]"
        initial="hidden"
        animate={shouldPlay ? 'visible' : 'hidden'}
      >
        {GARLANDS.map((g, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: '-30%' },
              visible: {
                opacity: 1,
                y: '0%',
                transition: { delay: g.delay, duration: 2.2, ease: MAJESTIC_EASE },
              },
            }}
            className={`absolute ${g.wrapper}`}
          >
            <motion.img
              src={getAssetUrl(`${MAJESTIC_ASSETS}/grass.png`)}
              alt=""
              className="w-full"
              style={{ rotate: g.rotate, scaleY: -1, scaleX: g.scaleX }}
              animate={
                shouldPlay
                  ? { rotate: [g.rotate, g.rotate + 1.2, g.rotate, g.rotate - 1.2, g.rotate] }
                  : { rotate: g.rotate }
              }
              transition={{
                delay: g.swayDelay,
                duration: g.swayDuration,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Hanging brass chandelier */}
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-[7svh] z-[5] w-[var(--lamp-w)] md:top-[5svh] md:w-[min(19svh,12rem)]"
        initial={{ y: '-140%', x: '-50%', opacity: 0 }}
        animate={
          shouldPlay
            ? { y: '0%', x: '-50%', opacity: 1 }
            : { y: '-140%', x: '-50%', opacity: 0 }
        }
        transition={{ delay: 1.1, duration: 2.4, ease: MAJESTIC_EASE }}
      >
        <motion.img
          src={getAssetUrl(`${MAJESTIC_ASSETS}/lamp-2.png`)}
          alt=""
          className="w-full origin-top"
          animate={shouldPlay ? { rotate: [0, 2.4, 0, -2.4, 0] } : { rotate: 0 }}
          transition={{ delay: 3.5, duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Candlelit banquet table */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-[calc(var(--table-h)-61.6vw)] z-[3] w-[125vw] max-w-none md:bottom-0 md:w-[min(52svh,40rem)]"
        initial={{ y: '45%', x: '-50%', opacity: 0 }}
        animate={
          shouldPlay
            ? { y: '0%', x: '-50%', opacity: 1 }
            : { y: '45%', x: '-50%', opacity: 0 }
        }
        transition={{ delay: 0.7, duration: 2.2, ease: MAJESTIC_EASE }}
      >
        <img
          src={getAssetUrl(`${MAJESTIC_ASSETS}/table.png`)}
          alt=""
          className="w-full"
        />
      </motion.div>

      {/* Centered typography */}
      <motion.div
        initial="hidden"
        animate={shouldPlay ? 'visible' : 'hidden'}
        style={{ '--name-fit': `calc(13svh / ${totalLines})` }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-8 pt-[calc(7svh+var(--lamp-w)*0.85+0.75rem)] pb-[calc(var(--table-h)+0.5rem)] md:pt-[calc(5svh+min(19svh,12rem)*0.85+0.75rem)] md:pb-[calc(min(52svh,40rem)*0.493+0.5rem)] text-center"
      >
        <div className="space-y-2 mb-[min(2rem,3svh)]">
          <motion.p
            variants={fadeUp}
            custom={2.4}
            className="font-body text-xs md:text-sm uppercase tracking-[0.4em] text-c1"
          >
            {firstLine}
          </motion.p>
          <motion.p
            variants={fadeUp}
            custom={2.6}
            className="font-body text-xs md:text-sm uppercase tracking-[0.4em] text-c1"
          >
            {secondLine}
          </motion.p>
        </div>

        <SettlingName lines={lines1} start={3} className={sizeClass} />

        {name2 && (
          <>
            <motion.p
              variants={fadeUp}
              custom={3.4}
              className="font-body italic text-[min(1.5rem,4svh)] leading-none md:text-[min(1.875rem,4svh)] text-c9 my-[0.1875rem]"
            >
              and
            </motion.p>
            <SettlingName lines={lines2} start={3.7} className={sizeClass} />
          </>
        )}

        <div className="flex items-center justify-center gap-4 mt-[min(2rem,3svh)] mb-[min(1.5rem,2.5svh)]">
          <motion.span
            variants={drawLine}
            custom={dividerStart}
            className="h-px w-14 md:w-20 origin-right bg-c9/70"
          />
          <motion.span
            variants={fadeUp}
            custom={dividerStart + 0.3}
            className="block h-1.5 w-1.5 rotate-45 bg-c9"
          />
          <motion.span
            variants={drawLine}
            custom={dividerStart}
            className="h-px w-14 md:w-20 origin-left bg-c9/70"
          />
        </div>

        <motion.p
          variants={fadeUp}
          custom={dividerStart + 0.5}
          className="font-body text-sm md:text-xl font-light tracking-[0.2em] text-c2"
        >
          {formattedDate}
        </motion.p>

        {venueLine && (
          <motion.p
            variants={fadeUp}
            custom={dividerStart + 0.7}
            className="font-body text-xs md:text-sm uppercase tracking-[0.3em] md:tracking-[0.4em] text-c3 mt-[min(1rem,2svh)]"
          >
            {venueLine}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
};
