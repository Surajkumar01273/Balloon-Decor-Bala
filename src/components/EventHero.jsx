import React from 'react';
import { motion } from 'framer-motion';

const EventHero = ({ eventHero }) => {
  return (
    <section className="overflow-x-hidden bg-[#78287D] py-8 text-white md:py-6">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 lg:grid-cols-2 lg:gap-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="flex flex-col justify-center font-[Calibri,Arial,sans-serif]"
        >
          <h1
            className="
              relative mb-4
              text-[24px] font-extrabold leading-[1.15]
              tracking-tight text-[#FFD166]
              sm:text-[30px]
              md:mb-6 md:text-[38px]
              lg:text-[52px]
            "
          >
            <span
              className="font-serifLogo"
              style={{ fontFamily: 'Playfair Display' }}
            >
              Why Choose{' '}
              <span className="font-semibold text-white">
                Balloon Decor Wala
              </span>{' '}
              for Your Event?
            </span>{' '}

            <span className="text-xl text-[#FFD166] sm:text-2xl">
              {eventHero?.subtitle}
            </span>
          </h1>

          <div
            className="
              text-[16px] leading-relaxed
              sm:text-[17px]
              md:text-[18px] md:font-bold md:leading-[2]
              lg:text-[20px]
            "
          >
            <ul className="list-disc space-y-2 pl-5">
              {eventHero?.description?.points?.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() =>
                window.open(
                  `https://wa.me/919878895539?text=${encodeURIComponent(
                    'Hello Balloon Decor Bala, I am interested in your balloon decoration services.'
                  )}`,
                  '_blank',
                  'noopener,noreferrer'
                )
              }
              className="
                mt-4 cursor-pointer rounded-full
                bg-[#FFD166] px-8 py-3
                text-lg font-bold text-[#78287D]
                shadow-lg transition-all duration-300
                hover:-translate-y-1
                hover:bg-white
                hover:shadow-xl
                sm:text-xl
                md:mt-6 md:text-2xl
              "
            >
              {eventHero?.description?.closing?.line2 ||
                'Book Now on WhatsApp'}
            </button>
          </div>
        </motion.div>

        {/* RIGHT IMAGE GALLERY */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="
            grid h-[420px] grid-cols-12 grid-rows-2
            gap-3
            sm:h-[480px]
            md:h-[480px] md:gap-4
          "
        >
          {/* MAIN LARGE IMAGE */}
          <div
            className="
              col-span-7 row-span-2
              min-h-0 overflow-hidden rounded-2xl
              shadow-xl
            "
          >
            <img
              src={eventHero?.images?.[0]}
              alt="Balloon Decoration"
              loading="lazy"
              className="
                h-full w-full object-cover object-center
                transition-transform duration-500
                hover:scale-105
              "
            />
          </div>

          {/* TOP SMALL IMAGE */}
          <div
            className="
              col-span-5 row-span-1
              min-h-0 overflow-hidden rounded-2xl
              shadow-xl
            "
          >
            <img
              src={eventHero?.images?.[1]}
              alt="Birthday Balloon Decoration"
              loading="lazy"
              className="
                h-full w-full object-center
                transition-transform duration-500
                hover:scale-105
              "
            />
          </div>

          {/* BOTTOM SMALL IMAGE */}
          <div
            className="
              col-span-5 row-span-1
              min-h-0 overflow-hidden rounded-2xl
              shadow-xl
            "
          >
            <img
              src={eventHero?.images?.[3]}
              alt="Event Balloon Decoration"
              loading="lazy"
              className="
                h-full w-full object-center
                transition-transform duration-500
                hover:scale-105
              "
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default EventHero;