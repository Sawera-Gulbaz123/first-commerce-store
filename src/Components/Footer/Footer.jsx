import React from "react";
import footer_logo from "../Assets/logo_big.png";
import instagram_icon from "../Assets/instagram_icon.png";
import pintester_icon from "../Assets/pintester_icon.png";
import whatsapp_icon from "../Assets/whatsapp_icon.png";

export default function Footer() {
  return (
    <div className="flex flex-col items-center justify-center gap-12 py-12 bg-white">
      {/* Logo */}
      <div className="flex items-center gap-4">
        <img src={footer_logo} alt="logo" className="w-12 sm:w-16" />
        <p className="text-gray-800 text-2xl sm:text-4xl font-bold">
          Shopping<span className="text-red-500">Spree</span>
        </p>
      </div>

      {/* Links */}
      <ul className="flex flex-wrap justify-center gap-6 sm:gap-12 text-gray-800 text-base sm:text-lg font-medium">
        <li className="cursor-pointer hover:text-red-500 transition">Company</li>
        <li className="cursor-pointer hover:text-red-500 transition">Products</li>
        <li className="cursor-pointer hover:text-red-500 transition">Offices</li>
        <li className="cursor-pointer hover:text-red-500 transition">About</li>
        <li className="cursor-pointer hover:text-red-500 transition">Contact</li>
      </ul>

      {/* Social Icons */}
      <div className="flex gap-4 sm:gap-6">
        <div className="p-2 sm:p-3 bg-gray-50 border border-gray-200 rounded cursor-pointer hover:bg-gray-100 transition">
          <img src={instagram_icon} alt="instagram" className="w-5 sm:w-6" />
        </div>
        <div className="p-2 sm:p-3 bg-gray-50 border border-gray-200 rounded cursor-pointer hover:bg-gray-100 transition">
          <img src={whatsapp_icon} alt="whatsapp" className="w-5 sm:w-6" />
        </div>
        <div className="p-2 sm:p-3 bg-gray-50 border border-gray-200 rounded cursor-pointer hover:bg-gray-100 transition">
          <img src={pintester_icon} alt="pinterest" className="w-5 sm:w-6" />
        </div>
      </div>

      {/* Copyright */}
      <div className="flex flex-col items-center gap-6 w-full mt-8 text-gray-800 text-sm sm:text-lg">
        <hr className="w-4/5 h-[3px] rounded-lg bg-gray-300 border-0" />
        <p>Copyright © 2025 - All Rights Reserved</p>
      </div>
    </div>
  );
}
