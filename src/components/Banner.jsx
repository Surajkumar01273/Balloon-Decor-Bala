import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import {
  FaChevronLeft,
  FaChevronRight,
  FaArrowRight,
} from 'react-icons/fa';

const slides = [
  {
    image: '/banner/banner1.png',
    title: 'Luxury Balloon Decorations',
    subtitle:
      'Transform every celebration into an unforgettable memory with premium balloon decorations and elegant event styling.',
  },
  {
    image: '/banner/banner2.png',
    title: 'Birthday Decoration',
    subtitle:
      'Beautiful birthday setups for kids and adults with customized themes and premium balloons.',
  },
  {
    image: '/banner/banner3.png',
    title: 'Baby Welcome Decoration',
    subtitle:
      'Create a beautiful and memorable welcome celebration with elegant balloon and floral decorations.',
  },
];

const whatsappNumber = '919878895539';

export default function Banner() {
  const whatsappMessage =
    'Hi, I would like to book your decoration service. Please share the details.';

  return (
    <section className="relative w-full overflow-hidden mt-28 lg:mt-30">
      <div
        className="
          relative
          w-full
          h-[400px]
          md:h-[400px]
          lg:h-[600px]
        "
      >
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          loop={true}
          speed={900}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={{
            prevEl: '.hero-prev',
            nextEl: '.hero-next',
          }}
          className="h-full w-full"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div
                className="
                  relative
                  h-full
                  w-full
                  bg-cover
                  bg-center
                  bg-no-repeat
                "
                style={{
                  backgroundImage: `url(${slide.image})`,
                }}
              >
                {/* Left Gradient Overlay */}
                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-r
                    from-black/60
                    via-black/50
                    to-transparent
                  "
                />

                {/* Content */}
                <div className="relative z-10 flex h-full items-center">
                  <div
                    className="
                      w-full
                      max-w-6xl
                      pl-6
                      pr-6
                      sm:pl-12
                      sm:pr-10
                      md:pl-20
                      lg:pl-32
                      xl:pl-40
                    "
                  >
                    <div className="max-w-4xl">
                      {/* Title */}
                      <h1
                        className="
                          hidden
                          md:block
                          text-white
                          font-extrabold
                          leading-tight
                          text-4xl
                          sm:text-5xl
                          md:text-6xl
                          lg:text-7xl
                          drop-shadow-lg
                        "
                      >
                        {slide.title}
                      </h1>

                      {/* Subtitle */}
                      <p
                        className="
                          hidden
                          md:block
                          mt-4
                          max-w-2xl
                          text-base
                          lg:text-xl
                          leading-relaxed
                          text-white/90
                          drop-shadow-md
                        "
                      >
                        {slide.subtitle}
                      </p>

                      {/* Book Now Button */}
                      <a
                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                          whatsappMessage
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          mt-60
                          md:mt-7
                          inline-flex
                          items-center
                          gap-4
                          rounded-xl
                          bg-zinc-600
                          hover:bg-pink-600
                          px-8
                          py-3.5
                          sm:px-10
                          sm:py-4
                          text-sm
                          sm:text-lg
                          font-semibold
                          text-white
                          shadow-lg
                          transition-all
                          duration-300
                          hover:scale-105
                          hover:shadow-xl
                        "
                      >
                        BOOK NOW
                        <FaArrowRight className="text-base sm:text-lg" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Left Arrow */}
        <button
          type="button"
          className="
            hero-prev
            absolute
            left-3
            sm:left-6
            lg:left-12
            xl:left-16
            top-1/2
            z-30
            -translate-y-1/2
            flex
            items-center
            justify-center
            text-white
            transition-all
            duration-300
            hover:scale-110
            hover:text-yellow-400
          "
          aria-label="Previous slide"
        >
          <FaChevronLeft
            className="
              text-2xl
              sm:text-3xl
              lg:text-4xl
            "
          />
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          className="
            hero-next
            absolute
            right-3
            sm:right-6
            lg:right-12
            xl:right-16
            top-1/2
            z-30
            -translate-y-1/2
            flex
            items-center
            justify-center
            text-white
            transition-all
            duration-300
            hover:scale-110
            hover:text-yellow-400
          "
          aria-label="Next slide"
        >
          <FaChevronRight
            className="
              text-2xl
              sm:text-3xl
              lg:text-4xl
            "
          />
        </button>
      </div>

      {/* Swiper Pagination */}
      <style>{`
        .swiper-pagination {
          bottom: 22px !important;
          z-index: 40 !important;
        }

        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #ffffff;
          opacity: 0.7;
          transition: all 0.3s ease;
        }

        .swiper-pagination-bullet-active {
          width: 34px;
          border-radius: 999px;
          background: #facc15;
          opacity: 1;
        }

        @media (max-width: 640px) {
          .swiper-pagination {
            bottom: 18px !important;
          }

          .swiper-pagination-bullet {
            width: 8px;
            height: 8px;
          }

          .swiper-pagination-bullet-active {
            width: 25px;
          }
        }
      `}</style>
    </section>
  );
}