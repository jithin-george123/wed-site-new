import React from 'react';

const FamilySideBlock = ({ side, align = 'left' }) => {
  if (!side) return null;

  const isRightAlign = align === 'right';
  const alignClass = isRightAlign
    ? 'pr-5 sm:pr-12 text-right'
    : 'pl-5 sm:pl-12 text-left';

  return (
    <div className={`${alignClass} space-y-2.5 sm:space-y-3.5`}>
      <h3 className="font-serif uppercase tracking-[0.14em] text-base sm:text-xl text-[#2C241E] font-medium">
        {side.heading}
      </h3>

      {side.name && (
        <p className="font-serif text-lg sm:text-2xl text-[#2A4D45] font-semibold leading-snug">
          {side.name}
        </p>
      )}

      <div className="space-y-2.5 sm:space-y-3 font-sans font-light text-xs sm:text-base text-[#5C5148] leading-relaxed">
        {side.parents && <p>{side.parents}</p>}
        {side.siblings && <p>{side.siblings}</p>}
        {side.address && <p className="whitespace-pre-line">{side.address}</p>}
      </div>
    </div>
  );
};

export const FamilySection = ({ data }) => {
  const family = data?.family || {};
  const groom = family.groom || {
    heading: "GROOM'S FAMILY",
    name: "Jerome George",
    parents: "S/O Mr. George MJ & Mrs. Beena AM",
    siblings: "Siblings: Jithin George",
    address: "Muthukattil (H),\nKadiyangadu, Kozhikode"
  };
  const bride = family.bride || {
    heading: "BRIDE'S FAMILY",
    name: "Jomol Jonny",
    parents: "D/O Mr. PM Jonny & Mrs. Judy Jonny",
    siblings: "Siblings: Leethiya PJ\nBabu Joy",
    address: "Vyppin, Ernakulam"
  };

  return (
    <section
      id="family-section"
      className="kayal-family-section relative py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-[#FAF7F0] overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="kayal-eyebrow text-xs tracking-[0.28em] text-[#2A4D45] font-sans font-semibold block mb-2 uppercase">
            {family.subtitle || "WITH THE BLESSINGS OF OUR LOVED ONES"}
          </p>
          <h2 className="kayal-script text-4xl sm:text-5xl md:text-6xl text-[#2C241E] mb-2 font-normal">
            {family.title || "Our Families"}
          </h2>
          <div className="w-16 h-0.5 bg-[#9E7D47]/40 mx-auto mt-3" />
        </div>

        {/* Vertical Split Timeline matching minimalist editorial layout */}
        <div className="relative max-w-3xl mx-auto py-4 sm:py-6">
          {/* Continuous central vertical line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-[#9E7D47]/35"
            aria-hidden="true"
          />

          {/* Row 1: Groom's Family on the right side of the center line */}
          <div className="relative grid grid-cols-2 items-start pb-14 sm:pb-20">
            <div />
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#9E7D47] ring-4 ring-[#FAF7F0] z-10"
              aria-hidden="true"
            />
            <FamilySideBlock side={groom} align="left" />
          </div>

          {/* Row 2: Bride's Family staggered on the left side of the center line */}
          <div className="relative grid grid-cols-2 items-start pt-2">
            <FamilySideBlock side={bride} align="right" />
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#9E7D47] ring-4 ring-[#FAF7F0] z-10"
              aria-hidden="true"
            />
            <div />
          </div>
        </div>
      </div>
    </section>
  );
};
