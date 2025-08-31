import React from "react";
import { Link } from "react-router-dom";

export default function Item({ id, image, name, new_price, old_price }) {
  return (
    <div className="w-full sm:w-72 md:w-80 lg:w-96 p-3 rounded-2xl shadow-md hover:shadow-xl transition">
      <Link to={`/product/${id}`} onClick={() => window.scrollTo(0, 0)} className="block">
        {/* Fixed-height frame for uniform cards; object-contain ensures full image is visible */}
        <div className="w-full h-72 sm:h-80 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden">
          <img
            src={image}
            alt={name}
            className="max-h-full max-w-full object-contain"
            loading="lazy"
          />
        </div>
      </Link>

      <p className="mt-3 text-gray-800 text-base sm:text-lg font-medium line-clamp-2">
        {name}
      </p>

      <div className="flex items-center gap-4 mt-2">
        <span className="text-gray-800 text-lg sm:text-xl font-semibold">${new_price}</span>
        <span className="text-gray-500 text-lg sm:text-xl font-medium line-through">${old_price}</span>
      </div>
    </div>
  );
}
