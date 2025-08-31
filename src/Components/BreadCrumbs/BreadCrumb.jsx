import React from 'react'
import arrow_icon from '../Assets/breadcrum_arrow.png'

export default function BreadCrumb({ product }) {
  return (
    <div
      className="
        flex items-center gap-2 text-gray-600 font-semibold capitalize
        text-sm sm:text-base md:text-lg
        mx-4 sm:mx-12 md:mx-20 lg:mx-44
        my-8 sm:my-12 md:my-16
      "
    >
      HOME <img src={arrow_icon} alt="" className="w-1 sm:w-2 md:w-3" /> SHOP{" "}
      <img src={arrow_icon} alt="" className="w-1 sm:w-2 md:w-3" />{" "}
      {product.category}{" "}
      <img src={arrow_icon} alt="" className="w-1 sm:w-2 md:w-3" />{" "}
      {product.name}
    </div>
  )
}
