import React from "react";
import data_product from "../Assets/data";
import Item from "../Item/Item"; // assuming Item will also be styled with Tailwind

export default function RelatedProducts() {
  return (
    <div className="flex flex-col items-center gap-6 py-10">
      {/* Heading */}
      <h1 className="text-4xl font-semibold text-gray-900">Related Products</h1>
      <hr className="w-44 h-1.5 rounded-full bg-gray-800 mb-8" />

      {/* Products Grid */}
      <div className="flex flex-wrap justify-center gap-10">
        {data_product.map((item, i) => (
          <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>
    </div>
  );
}
