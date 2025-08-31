import React from "react";

export default function Newsletter() {
  return (
    <div className="flex justify-center items-start mt-64 mb-36">
      <div className="w-[90%] md:w-[65%] h-[40vh] flex flex-col items-center justify-center px-6 md:px-36 bg-gradient-to-b from-[#fde1ff] to-[#e1ffea22] gap-6 rounded-2xl shadow-md">
        <h1 className="text-[#454545] text-3xl md:text-5xl font-semibold text-center">
          Get Exclusive Offers on Your Email
        </h1>
        <p className="text-[#454545] text-lg md:text-xl text-center">
          Subscribe to our newsletter and stay Updated
        </p>
        <div className="flex items-center justify-between bg-white w-full max-w-[730px] h-14 md:h-[70px] rounded-full border border-gray-200 px-4">
          <input
            type="email"
            placeholder="Your email id"
            className="flex-1 ml-2 outline-none border-none text-gray-700 text-sm md:text-base font-poppins"
          />
          <button className="w-28 md:w-[210px] h-12 md:h-[70px] rounded-full bg-black text-white text-sm md:text-base font-medium cursor-pointer">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}
