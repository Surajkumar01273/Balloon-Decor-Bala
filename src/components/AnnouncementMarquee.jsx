
import React from "react";

const announcements = [
  "Birthday & Kids Parties",
  "Just Married Room",
  "Haldi & Mehendi",
  "Anniversary Rings",
  "Wedding Car Decor",
  "Baby Welcome & Baby Shower",
];

const AnnouncementMarquee = () => {
  return (
    <section className="w-full overflow-hidden border-y border-[#eadfe2] bg-[#fbf6f6] py-3 sm:py-3.5">

      <div className="group flex w-max animate-marquee hover:[animation-play-state:paused]">

        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center"
            aria-hidden={group === 1}
          >
            {announcements.map((item, index) => (
              <div
                key={`${group}-${index}`}
                className="flex shrink-0 items-center gap-5 px-5 sm:gap-8 sm:px-7 lg:px-9"
              >
                <span className="text-[12px] text-[#c5aeb9] sm:text-sm">
                  ✦
                </span>

                <span className="whitespace-nowrap font-serif text-[17px] font-medium italic tracking-wide text-[#706568] transition-colors duration-300 hover:text-[#a45d78] sm:text-xl md:text-2xl">
                  {item}
                </span>

                <span className="text-[12px] text-[#c5aeb9] sm:text-sm">
                  ✦
                </span>
              </div>
            ))}
          </div>
        ))}

      </div>

      <style>
        {`
          @keyframes marquee {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }

          .animate-marquee {
            animation: marquee 38s linear infinite;
          }

          @media (max-width: 640px) {
            .animate-marquee {
              animation-duration: 28s;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .animate-marquee {
              animation: none;
            }
          }
        `}
      </style>

    </section>
  );
};

export default AnnouncementMarquee;
