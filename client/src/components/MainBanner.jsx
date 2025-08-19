import React from 'react';
import background from '../assets/background.jpg';
import background_sm from '../assets/background_sm.jpg';
import aro from '../assets/aro.jpg';
import aro2 from '../assets/aro2.png';
import { Link } from 'react-router-dom';

function MainBanner() {
  return (
    <div className="relative max-w-screen-lg mx-auto">
      {/* Responsive Background Image */}
      <img src={background} alt="banner" className="w-full max-h-96 object-cover hidden md:block" />
      <img src={background_sm} alt="banner" className="w-full max-h-96 object-cover md:hidden" />

      {/* Text Overlay */}
      <div className="absolute inset-0 flex flex-col items-center md:items-start justify-end md:justify-center pb-24 md:pb-0 px-4 md:pl-18 lg:pl-24">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center md:text-left max-w-[18rem] md:max-w-[20rem] lg:max-w-[26.25rem] leading-tight lg:leading-[1.5]">
          Freshness You Can Trust, Savings You Will Love!
        </h1>

        {/* CTA Buttons */}
        <div className="flex items-center mt-6 font-medium gap-4">
          <Link
            to="/products"
            className="group flex items-center gap-2 px-7 md:px-9 py-3 bg-primary hover:bg-primary-dull transition rounded text-white cursor-pointer"
          >
            Shop Now
            <img
              className="md:hidden transition group-hover:translate-x-1 w-5 h-5"
              src={aro2}
              alt="arrow"
            />
          </Link>

          <Link
            to="/products"
            className="group hidden md:flex items-center gap-2 px-9 py-3 cursor-pointer text-primary"
          >
            Explore Deals
            <img
              className="transition group-hover:translate-x-1 w-5 h-5"
              src={aro}
              alt="arrow"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MainBanner;
