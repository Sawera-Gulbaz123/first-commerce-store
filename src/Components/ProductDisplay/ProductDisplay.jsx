import React, { useContext } from "react";
import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";
import { ShopContext } from "../../Context/ShopContext";

export default function ProductDisplay({ product }) {
  const { addToCart } = useContext(ShopContext);

  return (
    <div className="flex flex-col lg:flex-row mx-6 lg:mx-32 my-10 lg:gap-20">
      {/* LEFT SIDE */}
      <div className="flex gap-4">
        {/* Small images */}
        <div className="flex flex-col gap-4">
          <img src={product.image} alt="" className="h-[140px] object-cover rounded" />
          <img src={product.image} alt="" className="h-[140px] object-cover rounded" />
          <img src={product.image} alt="" className="h-[140px] object-cover rounded" />
          <img src={product.image} alt="" className="h-[140px] object-cover rounded" />
        </div>

        {/* Main Image */}
        <div>
          <img
            src={product.image}
            alt=""
            className="w-[300px] sm:w-[380px] lg:w-[500px] h-[400px] sm:h-[480px] lg:h-[650px] object-cover rounded-md shadow-md"
          />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-col space-y-6 mt-8 lg:mt-0">
        <h1 className="text-[#242121] text-2xl sm:text-3xl lg:text-3xl font-bold">
          {product.name}
        </h1>

        {/* Stars */}
        <div className="flex items-center gap-2 text-[#1c1c1c] text-sm">
          <img src={star_icon} alt="" className="w-5" />
          <img src={star_icon} alt="" className="w-5" />
          <img src={star_icon} alt="" className="w-5" />
          <img src={star_icon} alt="" className="w-5" />
          <img src={star_dull_icon} alt="" className="w-5" />
          <p className="ml-2">122 reviews</p>
        </div>

        {/* Prices */}
        <div className="flex gap-6 text-xl font-semibold">
          <div className="text-[#818181] line-through">
            ${product.old_price}
          </div>
          <div className="text-[#ff4141]">${product.new_price}</div>
        </div>

        {/* Description */}
        <p className="text-gray-600 max-w-md leading-relaxed">
          A light weight usually knitted, pullover shirt, close-fitting with a
          round neckline and short sleeves, worn as an undershirt or outer
          garment.
        </p>

        {/* Sizes */}
        <div>
          <h2 className="text-[#656565] text-base font-medium mb-3">
            Select Size
          </h2>
          <div className="flex gap-4">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <div
                key={size}
                className="px-5 py-2 border border-gray-300 rounded cursor-pointer hover:bg-gray-100 text-sm"
              >
                {size}
              </div>
            ))}
          </div>
        </div>

        {/* Button */}
        <button
          onClick={() => addToCart(product.id)}
          className="px-8 py-3 w-[180px] text-sm font-semibold text-white bg-[#FF4141] rounded-md hover:bg-red-600 transition"
        >
          ADD TO CART
        </button>

        {/* Category + Tags */}
        <div className="text-sm text-gray-700 space-y-1">
          <p>
            <span className="font-semibold">Category: </span>Women, T-shirt,
            Crop Top
          </p>
          <p>
            <span className="font-semibold">Tags: </span>Modern, latest
          </p>
        </div>
      </div>
    </div>
  );
}
