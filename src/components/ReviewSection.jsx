
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Quote,
  MapPin,
  BadgeCheck,
  MessageCircle,
} from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Sector 56, Gurgaon",
    occasion: "Birthday Decoration",
    initials: "PS",
    review:
      "Absolutely loved the birthday decoration! The balloon arrangement, beautiful backdrop and attention to every little detail made our celebration truly special. The team was professional, creative and completed everything on time.",
  },
  {
    id: 2,
    name: "Ankit Verma",
    location: "DLF Phase 3, Gurgaon",
    occasion: "Anniversary Decoration",
    initials: "AV",
    review:
      "They transformed our room into a beautiful romantic setup. The combination of balloons, fairy lights and decorations was amazing. Great service, reasonable pricing and a very supportive team.",
  },
  {
    id: 3,
    name: "Neha Gupta",
    location: "Sohna Road, Gurgaon",
    occasion: "Baby Shower",
    initials: "NG",
    review:
      "The baby shower decoration was beyond our expectations! Everything looked elegant, premium and picture-perfect. The team understood exactly what we wanted and delivered a wonderful experience.",
  },
  {
    id: 4,
    name: "Rahul Mehta",
    location: "Sector 49, Gurgaon",
    occasion: "Surprise Birthday",
    initials: "RM",
    review:
      "Amazing experience from booking to setup! The decoration was beautiful and the finishing was excellent. They arrived on time and made our surprise celebration memorable.",
  },
  {
    id: 5,
    name: "Kavita Singh",
    location: "Palam Vihar, Gurgaon",
    occasion: "Welcome Baby",
    initials: "KS",
    review:
      "Beautiful decoration and fantastic service! The welcome baby theme was so adorable. Every detail was perfectly arranged and our family loved the entire setup.",
  },
  {
    id: 6,
    name: "Aman Kapoor",
    location: "Golf Course Road, Gurgaon",
    occasion: "Romantic Decoration",
    initials: "AK",
    review:
      "Wonderful decoration and excellent finishing! The entire room looked magical with balloons and lights. The team was punctual, friendly and very professional.",
  },
];

const ReviewSection = () => {
  const [active, setActive] = useState(0);
  const [perPage, setPerPage] = useState(3);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const startX = useRef(0);
  const endX = useRef(0);
  const isDragging = useRef(false);

  // Responsive cards
  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 640) {
        setPerPage(1);
      } else if (window.innerWidth < 1024) {
        setPerPage(2);
      } else {
        setPerPage(3);
      }
    };

    updateSlides();
    window.addEventListener("resize", updateSlides);

    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const totalPages = Math.ceil(reviews.length / perPage);

  // Keep active page valid on resize
  useEffect(() => {
    setActive((prev) => Math.min(prev, totalPages - 1));
  }, [totalPages]);

  // Automatic carousel
  useEffect(() => {
    if (isPaused || totalPages <= 1) return;

    const interval = setInterval(() => {
      setDirection(1);
      setActive((prev) => (prev + 1) % totalPages);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, totalPages]);

  // Swipe navigation
  const handleSwipe = () => {
    const distance = startX.current - endX.current;

    if (Math.abs(distance) < 50) return;

    if (distance > 0) {
      setDirection(1);
      setActive((prev) => (prev + 1) % totalPages);
    } else {
      setDirection(-1);
      setActive((prev) => (prev - 1 + totalPages) % totalPages);
    }
  };

  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    endX.current = e.changedTouches[0].clientX;
    handleSwipe();
    setIsPaused(false);
  };

  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.clientX;
    setIsPaused(true);
  };

  const handleMouseUp = (e) => {
    if (!isDragging.current) return;

    endX.current = e.clientX;
    isDragging.current = false;
    handleSwipe();
    setIsPaused(false);
  };

  const visibleReviews = reviews.slice(
    active * perPage,
    active * perPage + perPage
  );

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-gradient-to-b from-white via-pink-50/50 to-purple-50 py-6 sm:py-8 lg:py-10"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-pink-200/30 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-purple-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-pink-600 shadow-sm">
            <MessageCircle size={15} />
            Customer Love
          </span>

          <h2 className="text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Real Stories,{" "}
            <span className="bg-gradient-to-r from-pink-600 to-purple-700 bg-clip-text text-transparent">
              Happy Moments!
            </span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Every celebration deserves something special. Discover what
            customers have to say about their decoration experiences in Gurgaon.
          </p>

          <div className="mt-5 flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={19}
                className="fill-amber-400 text-amber-400"
              />
            ))}
          </div>
        </motion.div>

        {/* Rating Summary */}
        <div className="mx-auto mb-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-pink-100 bg-white p-4 text-center shadow-sm">
            <h3 className="text-2xl font-extrabold text-gray-900">
              5.0/5
            </h3>

            <div className="mt-2 flex justify-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className="fill-amber-400 text-amber-400"
                />
              ))}
            </div>

            <p className="mt-2 text-xs font-medium text-gray-500">
              Sample Rating
            </p>
          </div>

          <div className="rounded-2xl border border-pink-100 bg-white p-4 text-center shadow-sm">
            <h3 className="text-2xl font-extrabold text-gray-900">
              6+
            </h3>

            <p className="mt-2 text-xs font-medium text-gray-500">
              Sample Reviews
            </p>
          </div>

          <div className="col-span-2 rounded-2xl border border-pink-100 bg-white p-4 text-center shadow-sm sm:col-span-1">
            <h3 className="text-2xl font-extrabold text-gray-900">
              100%
            </h3>

            <p className="mt-2 text-xs font-medium text-gray-500">
              Celebration Focused
            </p>
          </div>
        </div>

        {/* Review Carousel */}
        <div
          className="relative cursor-grab select-none active:cursor-grabbing"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={(e) => {
            handleMouseUp(e);
            setIsPaused(false);
          }}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{ touchAction: "pan-y" }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${active}-${perPage}`}
              initial={{ opacity: 0, x: direction * 45 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -45 }}
              transition={{
                duration: 0.4,
                ease: "easeInOut",
              }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
            >
              {visibleReviews.map((review) => (
                <div
                  key={review.id}
                  className="group relative flex h-full flex-col rounded-3xl border border-pink-100 bg-white p-6 shadow-[0_10px_40px_rgba(120,40,125,0.06)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(120,40,125,0.12)] sm:p-7"
                >
                  {/* Quote Icon */}
                  <Quote
                    size={42}
                    className="absolute right-6 top-6 fill-pink-50 text-pink-100"
                  />

                  {/* Five Stars */}
                  <div className="mb-5 flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={17}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="relative z-10 flex-1 text-sm leading-7 text-gray-600">
                    "{review.review}"
                  </p>

                  <div className="my-6 h-px bg-gradient-to-r from-pink-100 via-purple-100 to-transparent" />

                  {/* Customer Details */}
                  <div className="mt-auto flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-700 text-base font-bold text-white shadow-md">
                      {review.initials}
                    </div>

                    <div className="min-w-0">
                      <h3 className="flex flex-wrap items-center gap-1 text-sm font-bold text-gray-900">
                        {review.name}
                        <BadgeCheck
                          size={15}
                          className="text-green-500"
                        />
                      </h3>

                      <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                        <MapPin
                          size={12}
                          className="shrink-0 text-pink-500"
                        />
                        {review.location}
                      </p>
                    </div>
                  </div>

                  {/* Occasion */}
                  <div className="mt-4">
                    <span className="inline-block rounded-full bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-700">
                      {review.occasion}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="mt-9 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > active ? 1 : -1);
                setActive(index);
              }}
              aria-label={`Go to review page ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                active === index
                  ? "w-8 bg-gradient-to-r from-pink-500 to-purple-700"
                  : "w-2.5 bg-purple-200 hover:bg-pink-400"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ReviewSection;
