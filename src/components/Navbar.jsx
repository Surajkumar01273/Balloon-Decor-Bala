import React, { useState } from 'react';
import { Search, Phone, MessageCircle } from 'lucide-react';
import Marque from '../components/Marque';
import { Link as ScrollLink } from 'react-scroll';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileDrop, setMobileDrop] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Packages', id: 'packages' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Contact Us', id: 'contact' },
  ];

  const decorationLinks = [];

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileDrop(false);
  };

  const scrollProps = {
    smooth: true,
    duration: 600,
    offset: -120,
  };

  return (
    <div className='fixed top-0 left-0 z-50 w-full bg-[#78287D]'>
      {/* Top Bar */}
      <div className='bg-white'>
        <div className='hidden px-4 py-1 lg:block'>
          <Marque />
        </div>

        <div className='flex items-center justify-between px-4 py-2 shadow-md lg:hidden'>
          <a
            href='tel:9878895539'
            className='flex items-center gap-2 font-semibold text-[#c72f57]'
          >
            <Phone size={20} />
            <span>Call Now</span>
          </a>

          <a
            href='https://wa.me/919878895539'
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center gap-2 font-semibold text-green-600'
          >
            <span>WhatsApp</span>
            <MessageCircle size={20} />
          </a>
        </div>
      </div>

      {/* Navbar */}
      <div className='px-0 py-2 lg:px-0'>
        <header className='relative flex items-center justify-between rounded-lg bg-white lg:mx-15 px-4 py-3'>
          {/* Logo */}
          <ScrollLink
            to='home'
            {...scrollProps}
            onClick={closeMobileMenu}
            className='group shrink-0 cursor-pointer'
          >
            <div className='flex flex-col select-none leading-none'>
              <span className='bg-gradient-to-r from-[#5B176B] via-[#8E2A91] to-[#D9468F] bg-clip-text text-[21px] font-black tracking-[-1px] text-transparent transition-all duration-300 group-hover:from-[#7C1F8C] group-hover:via-[#C026D3] group-hover:to-[#EC4899] sm:text-[25px] md:text-[29px]'>
                BALLOON DECOR
              </span>

              <div className='mt-1 flex items-center gap-2'>
                <span className='h-[2px] w-7 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] sm:w-9' />

                <span className='text-[11px] font-extrabold uppercase tracking-[5px] text-[#7C3AED] sm:text-xs md:text-sm'>
                  BALA
                </span>

                <span className='h-[2px] w-7 rounded-full bg-gradient-to-r from-[#EC4899] to-[#7C3AED] sm:w-9' />
              </div>
            </div>
          </ScrollLink>

          {/* Desktop Menu */}
          <ul className='hidden items-center gap-10 text-[20px] font-semibold lg:flex'>
            {/* Home + About */}
            {navLinks.slice(0, 2).map((item) => (
              <li key={item.id}>
                <ScrollLink
                  to={item.id}
                  {...scrollProps}
                  spy={true}
                  activeClass='active'
                  className='group relative cursor-pointer pb-2 text-black transition-all duration-300'
                >
                  <span className='transition-colors duration-300 group-hover:text-[#c72f57]'>
                    {item.name}
                  </span>

                  <span className='absolute -bottom-1 left-0 h-[3px] w-0 bg-[#c72f57] transition-all duration-300 group-hover:w-full' />
                </ScrollLink>
              </li>
            ))}

            {/* Decoration Dropdown */}
            <li
              className='relative'
              onMouseEnter={() => setDropOpen(true)}
              onMouseLeave={() => setDropOpen(false)}
            >
              <button
                type='button'
                className='group flex cursor-pointer items-center gap-1 text-black transition-colors duration-300 hover:text-[#c72f57]'
              >
                <ScrollLink
                  to='services'
                  {...scrollProps}
                  spy={true}
                  activeClass='active'
                  className='group relative cursor-pointer text-black transition-all duration-300'
                >
                  Services
                </ScrollLink>

                {/* <span className='text-lg transition-transform duration-300'>
                  {dropOpen ? '⌃' : '⌄'}
                </span> */}
              </button>
            </li>

            {/* Portfolio + Contact */}
            {navLinks.slice(2).map((item) => (
              <li key={item.id}>
                <ScrollLink
                  to={item.id}
                  {...scrollProps}
                  spy={true}
                  activeClass='active'
                  className='group relative cursor-pointer pb-2 text-black transition-all duration-300'
                >
                  <span className='transition-colors duration-300 group-hover:text-[#c72f57]'>
                    {item.name}
                  </span>

                  <span className='absolute -bottom-1 left-0 h-[3px] w-0 bg-[#c72f57] transition-all duration-300 group-hover:w-full' />
                </ScrollLink>
              </li>
            ))}
          </ul>

          {/* Right Icons */}
          <div className='flex items-center gap-8 pr-4'>
            {/* Mobile Menu Button */}
            <button
              type='button'
              aria-label='Toggle menu'
              className='flex flex-col gap-[6px] lg:hidden'
              onClick={() => setOpen((prev) => !prev)}
            >
              <span
                className={`h-[3px] w-10 bg-black transition-all duration-300 ${
                  open ? 'translate-y-[9px] rotate-45' : ''
                }`}
              />

              <span
                className={`h-[3px] w-10 bg-black transition-all duration-300 ${
                  open ? 'opacity-0' : ''
                }`}
              />

              <span
                className={`h-[3px] w-10 bg-black transition-all duration-300 ${
                  open ? '-translate-y-[9px] -rotate-45' : ''
                }`}
              />
            </button>

            {/* Search */}
            <Search className='hidden h-10 w-10 cursor-pointer pr-4 lg:block' />
          </div>
        </header>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className='h-[calc(100vh-110px)] overflow-y-auto bg-[#c72f57] py-8 lg:hidden'>
          <ul className='flex flex-col gap-6 px-4 pb-20 font-semibold text-white'>
            <li>
              <ScrollLink
                to='home'
                {...scrollProps}
                onClick={closeMobileMenu}
                className='block cursor-pointer text-lg'
              >
                Home
              </ScrollLink>
            </li>

            <li>
              <ScrollLink
                to='about'
                {...scrollProps}
                onClick={closeMobileMenu}
                className='block cursor-pointer text-lg'
              >
                About Us
              </ScrollLink>
            </li>

            {/* <li>

              {mobileDrop && (
                <ul className='mt-4 flex flex-col gap-3 border-l-2 border-white/40 pl-4 text-sm'>
                  {decorationLinks.map((item, index) => (
                    <li key={index}>
                      <ScrollLink
                        to={item.id}
                        {...scrollProps}
                        onClick={closeMobileMenu}
                        className='block cursor-pointer rounded-md py-1.5 transition-colors hover:text-pink-200'
                      >
                        {item.name}
                      </ScrollLink>
                    </li>
                  ))}
                </ul>
              )}
            </li> */}

            <li>
              <ScrollLink
                to='services'
                {...scrollProps}
                onClick={closeMobileMenu}
                className='block cursor-pointer text-lg'
              >
                Services
              </ScrollLink>
            </li>

            {/* <li>
              <ScrollLink
                to='portfolio'
                {...scrollProps}
                onClick={closeMobileMenu}
                className='block cursor-pointer text-lg'
              >
                Portfolio
              </ScrollLink>
            </li> */}

            {/* <li>
              <ScrollLink
                to='stats'
                {...scrollProps}
                onClick={closeMobileMenu}
                className='block cursor-pointer text-lg'
              >
                Our Stats
              </ScrollLink>
            </li> */}

            <li>
              <ScrollLink
                to='contact'
                {...scrollProps}
                onClick={closeMobileMenu}
                className='block cursor-pointer text-lg'
              >
                Contact Us
              </ScrollLink>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;