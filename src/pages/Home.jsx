import React from 'react';
import HeroBanner from '../components/HeroBanner';
import EventHero from '../components/EventHero';
import StatsSection from '../components/StatsSection';
import Portfolio from '../components/Portfolio';
import ServiceCategory from '../components/ServieCategory';
import { adultbirthday, anniversary, baby, balloon, eventContent, haldi, kidsbirthday, mehndi, room } from '../data';
import Banner from '../components/Banner';
import Map from '../components/Map';
import FAQ from '../components/FAQ';
import Decoration from '../components/Decoration';
import Packages from '../components/Packages';
import AnnouncementMarquee from '../components/AnnouncementMarquee';
import ReviewSection from '../components/ReviewSection';
import BalloonServices from '../components/BalloonServices';

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <section id='home'>
        {/* <HeroBanner /> */}
        <Banner />
      </section>
      <AnnouncementMarquee />
      <section id='about'>
        <EventHero eventHero={eventContent} />
      </section>
      {/* <Decoration services={balloon} /> */}

      {/* Services */}
      <section id='services'>
        <ServiceCategory services={balloon} title='OUR SERVICES' />
      </section>

      <section id='adultbirthday'>
        <BalloonServices services={adultbirthday} title='Adult Birthday Decoration' />
      </section>
      <BalloonServices services={kidsbirthday} title='Kids Birthday Decoration'/>
      <BalloonServices services={baby} title='Baby Shower Decoration' />
      <BalloonServices services={anniversary} title='Anniversary Decoration' />
      <BalloonServices services={room} title='Just Married Decoration' />
      <BalloonServices services={haldi} title='Haldi Decoration' />
      <BalloonServices services={mehndi} title='Mehndi Decoration' />

      <section id='packages'>
        <Packages />
      </section>

      {/* Stats */}
      <section id='stats'>
        <StatsSection />
      </section>

      {/* Portfolio / Gallery */}
      <section id='portfolio'>
        <Portfolio />
      </section>
      <section id='faq'>
        <FAQ />
      </section>
      <ReviewSection />
      <section id='contact'>
        <Map />
      </section>
    </div>
  );
};

export default Home;
