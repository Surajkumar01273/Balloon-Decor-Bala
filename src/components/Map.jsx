import React from 'react';

const Map = () => {
  const location = 'Sector 51, Gurgaon & Delhi NCR';

  return (
    <section className="w-full bg-white py-4 lg:py-6">
      <div className="mx-auto w-full max-w-8xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8 text-center">
          <span className="mb-2 inline-block text-sm font-bold uppercase tracking-[2px] text-purple-600">
            Find Us
          </span>

          <h2 className="text-4xl md:text-6xl font-extrabold tracking-wide text-gray-900">
            Our Location
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            Sector 51, Gurgaon & Delhi NCR
          </p>
        </div>

        {/* Map */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-lg">
          <iframe
            title="Sector 51 Gurgaon Map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              location
            )}&output=embed`}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

export default Map;