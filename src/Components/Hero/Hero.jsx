import React from "react";
import hand_icon from "../Assets/hand_icon.png";
import arrow_icon from "../Assets/arrow.png";
import hero_image from "../Assets/hero_image.png";

export default function Hero() {
  return (
    <div className="h-screen bg-gradient-to-b from-[#fde1ff] to-[#e1ffea22] flex flex-col md:flex-row">
      {/* Left Section */}
      <div className="flex-1 flex flex-col justify-center gap-5 px-6 sm:px-12 md:px-20 lg:pl-44 leading-tight">
        <h2 className="text-gray-900 text-lg sm:text-xl font-semibold">
          NEW ARRIVALS ONLY
        </h2>

        <div>
          <div className="flex items-center gap-4 sm:gap-6">
            <p className="text-gray-900 text-5xl sm:text-7xl lg:text-8xl font-bold">
              new
            </p>
            <img
              src={hand_icon}
              alt="hand icon"
              className="w-14 sm:w-20 lg:w-28"
            />
          </div>
          <p className="text-gray-900 text-5xl sm:text-7xl lg:text-8xl font-bold">
            collections
          </p>
          <p className="text-gray-900 text-5xl sm:text-7xl lg:text-8xl font-bold">
            for everyone
          </p>
        </div>

        {/* Button */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 w-56 sm:w-72 h-14 sm:h-16 rounded-full mt-6 bg-red-500 text-white text-lg sm:text-xl font-medium hover:bg-red-600 transition">
          <span>Latest Collection</span>
          <img src={arrow_icon} alt="arrow" className="w-5 sm:w-6" />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 flex justify-center items-center mt-8 md:mt-0">
        <img
          src={hero_image}
          alt="hero"
          className="w-64 sm:w-80 md:w-[400px] lg:w-[500px]"
        />
      </div>
    </div>
  );
}
