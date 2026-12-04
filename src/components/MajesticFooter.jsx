import React from 'react';
import { MAJESTIC_ASSETS, Reveal } from './Reveal';
import { getAssetUrl } from '../utils/assets';

export const MajesticFooter = ({ data }) => {
  const name1 = data.groomName || 'Jerome';
  const name2 = data.brideName || 'Jomol';
  const contact = data.contactEmail?.trim();
  const quote = data.footerQuote?.trim();

  return (
    <footer className="py-16 px-6 bg-c0 relative overflow-hidden">
      <Reveal className="max-w-md mx-auto flex flex-col items-center text-center gap-5">
        <img
          src={getAssetUrl(`${MAJESTIC_ASSETS}/lamp-2.png`)}
          alt=""
          aria-hidden="true"
          className="w-24 opacity-90 mb-1"
        />

        <h3 className="flex flex-col items-center font-display text-3xl md:text-4xl text-c6 tracking-wide">
          <span>{name1}</span>
          {name2 && (
            <>
              <span>&amp;</span>
              <span>{name2}</span>
            </>
          )}
        </h3>

        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-c9/70" />
          <span className="h-1.5 w-1.5 rotate-45 bg-c9" />
          <span className="h-px w-10 bg-c9/70" />
        </div>

        {contact ? (
          <div className="space-y-1">
            <p className="text-xs font-body uppercase tracking-[0.25em] text-c6/70">
              For any questions, please get in touch
            </p>
            <span className="text-c6 font-body font-light">{contact}</span>
          </div>
        ) : quote ? (
          <p className="text-xs font-body uppercase tracking-[0.25em] text-c6/70">
            {quote}
          </p>
        ) : null}
      </Reveal>
    </footer>
  );
};
