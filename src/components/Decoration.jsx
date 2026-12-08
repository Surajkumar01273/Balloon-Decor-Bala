import React from 'react';
import { motion } from 'framer-motion';

const Decoration = ({ services }) => {
  return (
    <section className="bg-[#78287D] px-4 py-8 font-[serif]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8">
        {services?.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 35, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
              ease: 'easeOut',
            }}
            className="group flex flex-col items-center"
          >
            {/* Circular Image */}
            <div
              className="
                relative
                aspect-square
                w-full
                max-w-[220px]
                overflow-hidden
                rounded-full
                border-4
                border-white/80
                shadow-[0_8px_25px_rgba(0,0,0,0.25)]
                transition-all
                duration-500
                group-hover:scale-105
                group-hover:border-white
                group-hover:shadow-[0_12px_35px_rgba(0,0,0,0.4)]
              "
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="
                  h-full
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-110
                "
              />

              {/* Hover Overlay */}
              <div
                className="
                  absolute
                  inset-0
                  flex
                  items-center
                  justify-center
                  rounded-full
                  bg-black/55
                  opacity-0
                  transition-all
                  duration-500
                  group-hover:opacity-100
                "
              >
                <a
                  href="tel:9878895539"
                  className="
                    rounded-full
                    bg-white
                    px-5
                    py-2
                    text-base
                    font-bold
                    tracking-wide
                    text-[#78287D]
                    shadow-lg
                    transition-all
                    duration-300
                    hover:scale-105
                    hover:bg-[#c72f57]
                    hover:text-white
                  "
                >
                  Call Now
                </a>
              </div>
            </div>

            {/* Title */}
            <h3
              className="
                mt-4
                text-center
                text-xl
                font-bold
                leading-tight
                text-white
                transition-all
                duration-300
                group-hover:-translate-y-1
                group-hover:text-white
                sm:text-2xl
              "
              style={{
                textShadow:
                  '1px 1px 0 rgba(0,0,0,0.3), 2px 2px 4px rgba(0,0,0,0.2)',
              }}
            >
              {item.title}
            </h3>

            {/* Book Button */}
            <a
              href="https://wa.me/919878895539?text=Hello%20I%20want%20to%20book%20decoration%20service"
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-3
                inline-flex
                items-center
                justify-center
                rounded-full
                bg-[#c72f57]
                px-5
                py-2
                text-sm
                font-bold
                tracking-wide
                text-white
                shadow-md
                transition-all
                duration-300
                hover:scale-105
                hover:bg-white
                hover:text-[#78287D]
                hover:shadow-lg
                sm:text-base
              "
            >
              Book Now
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Decoration;
