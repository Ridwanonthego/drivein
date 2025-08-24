import React from 'react';
import PageContainer from '../components/PageContainer';
import { NavLink } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative overflow-hidden halftone-dot-blue border-b-4 border-brand-text">
        <div className="relative h-full flex flex-col justify-center items-center text-center px-4 z-10 py-24">
          <h1 className="text-8xl md:text-9xl font-display text-brand-bg" style={{ WebkitTextStroke: '3px #2E2E2E', textShadow: '6px 6px 0px #D72C2C' }}>Shankweiler’s</h1>
          <p className="mt-2 text-5xl md:text-6xl font-display text-brand-yellow" style={{ WebkitTextStroke: '2px #2E2E2E' }}>AMERICA’S OLDEST Drive-In</p>
          <p className="mt-4 text-xl font-semibold text-brand-bg max-w-2xl bg-brand-text/50 px-4 py-2">
            Since 1934, lighting up the night with double features under the stars.
          </p>
        </div>
      </div>

      <PageContainer>
        {/* Now Showing Section */}
        <div className="bg-brand-bg border-4 border-brand-text shadow-hard overflow-hidden md:grid md:grid-cols-5 md:gap-8 items-center p-4">
          <div className="md:col-span-3 p-4">
            <h2 className="text-sm font-bold text-brand-text uppercase tracking-widest bg-brand-yellow inline-block px-2 py-1">Now Showing</h2>
            <p className="mt-4 text-5xl font-display font-bold text-brand-red">Friday (8/22) - Wednesday (8/27)</p>
            <p className="mt-4 text-brand-text text-lg">
              Join us for a "Date Night @ the Movies" event! A double feature of the new comedy <strong className="text-brand-red">THE NAKED GUN</strong> followed by the horror hit, <strong className="text-brand-red">TOGETHER</strong>!
            </p>
            <div className="mt-6">
                <a href="#/events" className="inline-block bg-brand-red text-brand-bg font-bold py-3 px-8 border-2 border-brand-text shadow-hard-sm hover:bg-brand-yellow hover:text-brand-text transition-all duration-200 text-lg uppercase">
                    Tickets & Showtimes
                </a>
            </div>
          </div>
          <div className="hidden md:block md:col-span-2 mt-6 md:mt-0">
            <div className="duotone-wrapper">
              <img src="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/143b6efb-2335-4141-963d-6eba919a0e9b/shankdate.jpg" alt="Date Night Special" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Meet the Owners Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-4 border-brand-text shadow-hard p-8">
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:order-2">
                <div className="duotone-wrapper">
                    <img src="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/4bbb9138-7fec-41c6-980c-65ae09d6c1e8/ProjectorMatt.jpg" alt="Matt McClanahan" className="w-full h-auto object-cover max-w-[200px] mx-auto"/>
                </div>
                <div className="duotone-wrapper blue">
                    <img src="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/60cded48-2e68-402c-8885-3f250cc09090/moi.jpg" alt="Lauren McChesney" className="w-full h-auto object-cover max-w-[200px] mx-auto"/>
                </div>
            </div>
            <div className="md:order-1">
                <h2 className="text-5xl font-display text-brand-blue">Keeping a Legacy Alive</h2>
                <p className="mt-4 text-lg text-brand-text">
                    Meet Matt and Lauren, the passionate owners dedicated to preserving America's Oldest Drive-In. After reviving other local theaters, they took the reins of Shankweiler's in 2022. With a deep love for cinema and community, they've expanded operations to year-round and continue to innovate while honoring the theater's rich history.
                </p>
                <div className="mt-6">
                    <NavLink to="/about" className="inline-block bg-brand-blue text-brand-bg font-bold py-3 px-8 border-2 border-brand-text shadow-hard-sm hover:bg-brand-yellow hover:text-brand-text transition-all duration-200 text-lg uppercase">
                        Read Their Story
                    </NavLink>
                </div>
            </div>
        </div>

        {/* Date Night Special */}
        <div className="mt-16 text-center border-4 border-brand-text p-8 bg-brand-bg halftone-dot-yellow">
            <h3 className="text-5xl font-display text-brand-text">Date Night Cheese Boxes</h3>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-brand-text">
                We've teamed up with Abby from The Aging Moon to offer themed craft cheese boxes. The perfect treat for sharing under the stars! Pre-order when you purchase tickets online.
            </p>
            <div className="mt-6 inline-block">
                <div className="duotone-wrapper blue">
                  <img src="https://images.unsplash.com/photo-1626352249538-3c4d57c9e013?q=80&w=2070&auto=format&fit=crop" alt="A delicious cheese box with crackers and fruit" className="mx-auto max-w-md w-full" />
                </div>
            </div>
        </div>

        {/* History Section */}
        <div className="mt-16 text-center">
            <h2 className="text-6xl font-display text-brand-red" style={{ WebkitTextStroke: '2px #2E2E2E' }}>Nearly a Century of Cinema</h2>
            <p className="mt-2 text-xl max-w-3xl mx-auto">From speaker poles to digital projectors, our history is one of constant innovation. Here are a few milestones:</p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
                <div className="border-2 border-brand-text p-4 bg-brand-bg shadow-hard-sm">
                    <p className="font-display text-4xl text-brand-red">1934</p>
                    <p className="mt-2 text-brand-text">Opened as America's 2nd Drive-in, and Pennsylvania's 1st.</p>
                </div>
                <div className="border-2 border-brand-text p-4 bg-brand-bg shadow-hard-sm">
                    <p className="font-display text-4xl text-brand-red">1955</p>
                    <p className="mt-2 text-brand-text">Rebuilt after Hurricane Diane with a new CinemaScope Screen.</p>
                </div>
                <div className="border-2 border-brand-text p-4 bg-brand-bg shadow-hard-sm">
                    <p className="font-display text-4xl text-brand-red">1986</p>
                    <p className="mt-2 text-brand-text">Became the 1st Drive-in to feature audio in FM broadcast Stereo.</p>
                </div>
                <div className="border-2 border-brand-text p-4 bg-brand-bg shadow-hard-sm">
                    <p className="font-display text-4xl text-brand-red">2022</p>
                    <p className="mt-2 text-brand-text">New ownership begins year-round operation for the first time.</p>
                </div>
            </div>
            <div className="mt-8">
                <NavLink to="/history" className="inline-block bg-brand-red text-brand-bg font-bold py-3 px-8 border-2 border-brand-text shadow-hard-sm hover:bg-brand-yellow hover:text-brand-text transition-all duration-200 text-lg uppercase">
                    Explore Our Full History
                </NavLink>
            </div>
        </div>

        {/* Email Signup */}
        <div className="mt-16 border-4 border-brand-text shadow-hard">
          <div className="bg-brand-red p-8 text-center">
              <h3 className="text-4xl font-display text-brand-bg" style={{ WebkitTextStroke: '2px #2E2E2E' }}>Stay In The Loop!</h3>
              <p className="text-brand-bg mt-2 font-semibold">Get updates on showtimes and special events.</p>
              <form className="mt-4 max-w-md mx-auto flex flex-col sm:flex-row gap-2">
                  <input type="email" placeholder="your.email@example.com" className="flex-grow p-3 bg-brand-bg text-brand-text border-2 border-brand-text focus:ring-2 focus:ring-brand-yellow outline-none transition-all placeholder:text-brand-text/60" />
                  <button type="submit" className="bg-brand-yellow text-brand-text font-bold py-3 px-6 border-2 border-brand-text shadow-hard-sm hover:bg-brand-bg transition-colors">Sign Up</button>
              </form>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

export default HomePage;