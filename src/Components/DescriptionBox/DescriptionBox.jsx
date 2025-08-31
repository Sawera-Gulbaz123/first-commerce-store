import React from "react";

export default function DescriptionBox() {
  return (
    <div className="mx-4 sm:mx-12 md:mx-20 lg:mx-44 my-20">
      {/* Navigator Tabs */}
      <div className="flex">
        <div className="flex items-center justify-center text-sm sm:text-base font-semibold w-40 h-16 border border-gray-300">
          Description
        </div>
        <div className="flex items-center justify-center text-sm sm:text-base font-semibold w-40 h-16 border border-gray-300 bg-gray-50 text-gray-600">
          Reviews (122)
        </div>
      </div>

      {/* Description Text */}
      <div className="flex flex-col gap-6 border border-gray-300 p-6 sm:p-10 mt-6">
        <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
          E-commerce stores have revolutionized the way people shop by providing
          a convenient and accessible platform to buy and sell products online.
          Unlike traditional stores, an e-commerce store is available 24/7,
          allowing customers to browse, compare, and purchase items from the
          comfort of their homes. It also enables businesses to reach a global
          audience, reduce operational costs, and personalize the shopping
          experience through technology. With features like secure payment
          methods, fast delivery, and customer reviews, e-commerce has become an
          essential part of modern life, making shopping easier, faster, and
          more efficient.
        </p>
      </div>
    </div>
  );
}
