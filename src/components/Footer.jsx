import React from 'react';
import { FaInstagramSquare } from 'react-icons/fa';
import { IoMdMail } from 'react-icons/io';
import { IoCall } from 'react-icons/io5';
import { Link } from 'react-router-dom'; // ✅ added

const Footer = () => {
  return (
    <footer className='relative text-white'>
      <div className="absolute inset-0 bg-[url('/party/party2.jpg')] bg-cover bg-center" />
      <div className='absolute inset-0 bg-black/80' />

      <div className='relative max-w-7xl mx-auto px-5 pt-8 pb-16 lg:pb-0'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12'>
          {/* Logo & About */}
          <div>
            <div className='flex flex-col leading-none select-none'>
              <span className='bg-gradient-to-r from-[#5B176B] via-[#8E2A91] to-[#D9468F] bg-clip-text text-[21px] font-black tracking-[-1px] text-transparent transition-all duration-300 group-hover:from-[#7C1F8C] group-hover:via-[#C026D3] group-hover:to-[#EC4899] sm:text-[25px] md:text-[29px]'>
                BALLOON DECOR
              </span>

              <div className='mt-1.5 flex items-center gap-2'>
                <span className='h-[2px] w-7 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] sm:w-9' />

                <span className='text-[11px] font-extrabold uppercase tracking-[5px] text-[#7C3AED] sm:text-xs md:text-sm'>
                  BALA
                </span>

                <span className='h-[2px] w-7 rounded-full bg-gradient-to-r from-[#EC4899] to-[#7C3AED] sm:w-9' />
              </div>
            </div>

            <p className='text-lg leading-relaxed text-gray-300 font-medium'>
            Premium Balloon & Event Decorations for Every Celebration.
            </p>
          </div>

          {/* Useful Links (NO CHANGE) */}
          <div>
            <h3 className='text-xl font-bold mb-5 text-[#f4c430]'>
              Useful Links
            </h3>
            <ul className='space-y-3 text-lg font-semibold text-gray-300'>
              <li className='hover:text-white cursor-pointer'>
                <Link to='#'>Home</Link>
              </li>
              <li className='hover:text-white cursor-pointer'>
                <Link to='#'>About Us</Link>
              </li>
              <li className='hover:text-white cursor-pointer'>
                <Link to='#'>Party Planning</Link>
              </li>
              <li className='hover:text-white cursor-pointer'>
                <Link to='#'>Portfolio</Link>
              </li>
              <li className='hover:text-white cursor-pointer'>
                <Link to='#'>Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Our Services (ONLY THIS USES LINK) */}
          <div>
            <h3 className='text-xl font-bold mb-5 text-[#f4c430]'>
              Decoration
            </h3>
            <ul className='space-y-3 text-lg font-semibold text-gray-300'>
              <li>
                <Link to='#' className='hover:text-white'>
                  Adult's Birthday
                </Link>
              </li>
              <li>
                <Link to='#' className='hover:text-white'>
                  Kid's Birthday
                </Link>
              </li>
              <li>
                <Link to='#' className='hover:text-white'>
                  New Born Baby
                </Link>
              </li>
              <li>
                <Link to='#' className='hover:text-white'>
                  Anniversary
                </Link>
              </li>
              <li>
                <Link to='#' className='hover:text-white'>
                  First Night Deor
                </Link>
              </li>
              <li>
                <Link to='#' className='hover:text-white'>
                  Haldi
                </Link>
              </li>
              <li>
                <Link to='#' className='hover:text-white'>
                  Mehndi
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us (NO CHANGE) */}
          <div>
            <h3 className='text-xl font-bold mb-5 text-[#f4c430]'>
              Contact Us
            </h3>

            <p className='text-lg text-gray-300 font-medium mb-3'>
               Sector 51, Gurgaon & Delhi NCR
            </p>

            <div className='text-md font-semibold mb-2 flex items-center gap-2'>
              <IoCall className='text-[#f4c430] text-xl' />
              <p>+91-9878895539</p>
            </div>
            {/* <p className='text-md font-semibold flex items-center gap-2'>
              <IoMdMail className='text-[#f4c430] text-xl' />
              enquiry@yourchoiceevent.com
            </p> */}
            <div className='flex gap-4 mt-4 text-[#f4c430] text-xl'>
              <a
                href='#'
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-2 hover:text-white'
              >
                <FaInstagramSquare className='text-red-500 text-2xl' />
                Follow Us
              </a>
            </div>
          </div>
        </div>

        <div className='border-t border-gray-700 mt-6 md:text-center text-xs text-center lg:text-lg text-gray-400 py-2'>
          © {new Date().getFullYear()} Balloon Decor Bala. All Rights
          Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
