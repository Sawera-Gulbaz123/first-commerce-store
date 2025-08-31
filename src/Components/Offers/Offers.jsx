import React from "react";
import exclusive_image from "../Assets/exclusive_image.png";

export default function Offers() {
  return (
    // full-width section so the gradient spans the entire viewport
    <section className="w-full bg-gradient-to-b from-[#fde1ff] to-[#e1ffea22] py-20 mb-50">
      {/* centered page container with equal left/right padding */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* layout: stacked on mobile, two columns on md+ with equal halves */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* left column (text) */}
          <div className="md:w-1/2 flex flex-col justify-center text-center md:text-left">
            <h1 className="text-[#171717] text-4xl md:text-6xl font-semibold leading-tight">
              Exclusive
            </h1>
            <h1 className="text-[#171717] text-4xl md:text-6xl font-semibold leading-tight -mt-2">
              Offers For You
            </h1>

            <p className="text-[#171717] text-sm md:text-lg font-semibold mt-4">
              ONLY ON BEST SELLERS PRODUCT
            </p>

            <button
              className="mt-6 inline-block px-8 py-3 md:px-10 md:py-4 rounded-full bg-[#ff4141] text-white text-base md:text-lg font-medium transition-transform duration-200 hover:bg-[#c51d1d] hover:scale-105"
              aria-label="Check Now"
            >
              Check Now
            </button>
          </div>

          {/* right column (image) */}
          <div className="md:w-1/2 flex items-center justify-center md:justify-end mt-6 md:mt-0">
            <img
              src={exclusive_image}
              alt="Exclusive offer"
              className="w-[260px] sm:w-[340px] md:w-[420px] lg:w-[500px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
