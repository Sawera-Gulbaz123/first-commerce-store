import React from "react";
import data_product from "../Assets/data";
import Item from "../Item/Item";

export default function Popular() {
  return (
    <div className="flex flex-col items-center gap-3 py-12">
      <h1 className="text-[50px] font-semibold text-[#171717]">
        POPULAR IN WOMEN
      </h1>
      <hr className="w-[200px] h-[6px] rounded-[10px] bg-[#252525]" />
      <div className="flex gap-8 mt-12">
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
