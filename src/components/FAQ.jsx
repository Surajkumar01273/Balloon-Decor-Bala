import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqData = [
  {
    question: 'What types of balloon decorations do you provide?',
    answer:
      'We provide premium balloon decorations for birthdays, anniversaries, baby showers, welcome parties, festivals, office openings, and traditional ceremonies.',
  },
  {
    question: 'Do you provide birthday balloon decoration at home?',
    answer:
      'Yes, we provide professional balloon decoration services at homes, hotels, banquet halls, offices, and other event venues.',
  },
  {
    question: 'How much does balloon decoration cost?',
    answer:
      'Our decoration packages start from affordable options and vary depending on the theme, venue, balloon quantity, design, and customization requirements.',
  },
  {
    question: 'Can I choose a custom balloon decoration theme?',
    answer:
      'Absolutely. You can share your preferred colors, theme, occasion, or reference design, and our team can create a decoration according to your requirements.',
  },
  {
    question: 'How early should I book balloon decoration?',
    answer:
      'We recommend booking as early as possible, especially for weekends, festivals, and special occasions. However, last-minute bookings may also be available depending on our schedule.',
  },
  {
    question: 'Do you provide decoration setup and removal?',
    answer:
      'Yes, our team handles the decoration setup at the selected venue. Removal service can also be arranged based on the decoration package and requirements.',
  },
  {
    question: 'Which locations do you cover?',
    answer:
      'Balloon Decor Bala provides decoration services across Gurgaon and nearby Delhi NCR locations. Contact us with your venue location to confirm availability.',
  },
  {
    question: 'How can I book Balloon Decor Bala?',
    answer:
      'You can contact us by phone or WhatsApp, share your event date, location, occasion, and decoration requirements, and our team will help you choose the right package.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="w-full bg-white py-4 lg:py-6">
      <div className="mx-auto w-full max-w-8xl px-4 sm:px-6 lg:px-15">
        {/* Heading */}
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-12">
          <span className="mb-2 inline-block text-sm font-bold uppercase tracking-[2px] text-purple-600">
            FAQ
          </span>

          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            Everything you need to know about our balloon decoration services
            and booking process.
          </p>
        </div>

        {/* FAQ List */}
        <div className="mx-auto max-w-8xl space-y-3">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-purple-200 bg-purple-50/50 shadow-sm'
                    : 'border-gray-200 bg-white hover:border-purple-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="text-sm font-bold leading-6 text-gray-900 sm:text-base lg:text-lg">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? 'bg-purple-600 text-white'
                        : 'bg-purple-100 text-purple-600'
                    }`}
                  >
                    {isOpen ? (
                      <Minus size={17} strokeWidth={2.5} />
                    ) : (
                      <Plus size={17} strokeWidth={2.5} />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-6 text-gray-600 sm:px-6 sm:pb-6 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;