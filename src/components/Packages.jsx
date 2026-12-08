
import React from "react";
import { motion } from "framer-motion";
import {
  Check,
  ArrowRight,
  Sparkles,
  Flower2,
} from "lucide-react";

const WHATSAPP_NUMBER = "919878895539";

const packages = [
  {
    id: 1,
    label: "BASIC HOME",
    price: "1,599",
    subtitle: "Beautiful celebrations for your special moments",
    features: [
      "Organic pastel balloon wall arch (100+ balloons)",
      "Happy Birthday or Welcome Baby foil banner",
      "Warm fairy light curtain framing included",
      "Professional home decoration setup",
      "Pay Cash / UPI after setup",
    ],
    featured: false,
  },
  {
    id: 2,
    label: "RING & BRIDAL SIGNATURE",
    price: "2,499",
    subtitle: "Our signature styling for unforgettable memories",
    features: [
      "6ft Circular Balloon Ring OR Net Canopy Setup",
      "Neon Happy Birthday / Better Together / Anniversary light",
      "Fresh rose petals, LED candles & floor balloons",
      "Custom color choice matched to your outfit",
      "Free date reschedule & Pay After Setup",
    ],
    featured: true,
  },
  {
    id: 3,
    label: "HALDI & GRAND VENUE",
    price: "4,499",
    subtitle: "Grand celebrations with luxurious decoration",
    features: [
      "Full Haldi marigold waterfall OR grand theme stage",
      "Fresh genda, mogra & customized name cutouts",
      "Double balloon pillars, props & entrance gate",
      "Dedicated 3-person on-site setup team",
      "Complete timely handover before guests arrive",
    ],
    featured: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Packages = () => {
  const handleBooking = (pkg) => {
    const message = `Hello Balloon Decor Bala! I am interested in the ${pkg.label} decoration package priced at ₹${pkg.price}. Please share more details.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section
      id="packages"
      className="relative overflow-hidden bg-[#FFFCFA] px-4 py-8 sm:px-6 lg:px-10 lg:py-10"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#78287D]/[0.04] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-[#FFD166]/[0.10] blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center sm:mb-16"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#78287D] sm:text-xs">
            Decoration Packages
          </span>

          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#241B25] sm:text-5xl lg:text-[54px]">
            Our Theme{" "}
            <span className="italic text-[#78287D]">
              Packages
            </span>
          </h2>

          <div className="mt-6 flex items-center justify-center gap-4">
            <span className="h-px w-16 bg-[#78287D]/20 sm:w-28" />
            <Flower2
              size={19}
              strokeWidth={1.3}
              className="text-[#C69B43]"
            />
            <span className="h-px w-16 bg-[#78287D]/20 sm:w-28" />
          </div>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
            Thoughtfully designed decoration packages to make
            every celebration beautiful, memorable and special.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {packages.map((pkg) => (
            <motion.div
              key={pkg.id}
              variants={cardVariants}
              whileHover={{ y: -9 }}
              className={`group relative flex flex-col rounded-[27px] border p-7 transition-all duration-500 sm:p-8 ${
                pkg.featured
                  ? "border-[#78287D] bg-[#78287D] text-white shadow-[0_24px_65px_rgba(120,40,125,0.20)] lg:scale-[1.025]"
                  : "border-[#78287D]/10 bg-white text-[#241B25] shadow-[0_12px_40px_rgba(40,20,40,0.035)] hover:border-[#78287D]/30 hover:shadow-[0_22px_50px_rgba(40,20,40,0.09)]"
              }`}
            >
              {/* Featured Badge */}
              {pkg.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-[#FFD166] px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#4A2850]">
                  Popular
                </span>
              )}

              {/* Package Name */}
              <div className="mb-6">
                <span
                  className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                    pkg.featured
                      ? "text-white/75"
                      : "text-[#78287D]/75"
                  }`}
                >
                  {pkg.label}
                </span>

                {/* Price */}
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-serif text-2xl">₹</span>
                  <h3 className="font-serif text-5xl tracking-tight sm:text-[50px]">
                    {pkg.price}
                  </h3>
                </div>

                <p
                  className={`mt-2 min-h-[45px] text-sm leading-6 ${
                    pkg.featured ? "text-white/80" : "text-gray-500"
                  }`}
                >
                  {pkg.subtitle}
                </p>
              </div>

              {/* Divider */}
              <div
                className={`mb-7 h-px w-full ${
                  pkg.featured ? "bg-white/20" : "bg-[#78287D]/10"
                }`}
              />

              {/* Features */}
              <ul className="mb-9 flex-1 space-y-5">
                {pkg.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-[13px] leading-[1.7] sm:text-sm"
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        pkg.featured
                          ? "bg-white/20 text-white"
                          : "bg-[#78287D]/[0.08] text-[#78287D]"
                      }`}
                    >
                      <Check size={12} strokeWidth={2.5} />
                    </span>

                    <span
                      className={
                        pkg.featured
                          ? "text-white/95"
                          : "text-gray-600"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Booking Button */}
              <button
                onClick={() => handleBooking(pkg)}
                className={`group/btn flex w-full items-center justify-center gap-3 rounded-full px-6 py-4 text-sm font-semibold transition-all duration-300 ${
                  pkg.featured
                    ? "bg-white text-[#78287D] hover:bg-[#FFD166] hover:text-[#4A2850]"
                    : "bg-[#78287D] text-white hover:bg-[#5B176B]"
                }`}
              >
                Book This Package
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover/btn:translate-x-1"
                />
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-center justify-center gap-2 text-center"
        >
          <div className="flex items-center gap-2 text-[#78287D]">
            <Sparkles size={16} />
            <span className="text-sm font-semibold">
              Every Celebration Deserves Something Special
            </span>
            <Sparkles size={16} />
          </div>

          <p className="max-w-xl text-xs leading-6 text-gray-500 sm:text-sm">
            Custom themes and personalized decoration are also
            available. Final package pricing may vary depending
            on design, venue and customization.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Packages;
