import React, { useContext } from "react";
import { ShopContext } from "../../Context/ShopContext";
import remove_icon from "../Assets/cart_cross_icon.png";

export default function CartItems() {
  const { all_product, cartItems, removeFromCart, getTotalCartAmount } =
    useContext(ShopContext);

  return (
    <div className="mx-4 sm:mx-12 md:mx-20 lg:mx-44 my-12">
      {/* Header Row */}
      <div className="grid grid-cols-6 items-center gap-6 sm:gap-12 text-gray-700 text-sm sm:text-base md:text-lg font-semibold border-b pb-4">
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>

      {/* Cart Items */}
      {all_product.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div key={e.id} className="border-b py-4">
              <div className="grid grid-cols-6 items-center gap-6 sm:gap-12 text-gray-600 text-sm sm:text-base">
                <img src={e.image} alt="" className="h-12 sm:h-16" />
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button className="w-12 sm:w-16 h-10 border-2 border-gray-200 bg-white">
                  {cartItems[e.id]}
                </button>
                <p>${e.new_price * cartItems[e.id]}</p>
                <img
                  src={remove_icon}
                  alt="remove"
                  className="w-4 sm:w-5 cursor-pointer mx-auto"
                  onClick={() => removeFromCart(e.id)}
                />
              </div>
            </div>
          );
        }
        return null;
      })}

      {/* Totals + Promo Code */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 mt-16">
        {/* Totals Section */}
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-xl font-bold">Cart Totals</h1>
          <hr className="border-t-2 border-gray-300" />

          <div>
            <div className="flex justify-between py-2 text-gray-700">
              <p>Sub total</p>
              <p>${getTotalCartAmount}</p>
            </div>
            <hr />
            <div className="flex justify-between py-2 text-gray-700">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />
            <div className="flex justify-between py-2 font-semibold text-gray-800">
              <h3>Total</h3>
              <h3>${getTotalCartAmount}</h3>
            </div>
          </div>

          <button className="w-48 sm:w-64 h-14 bg-red-500 text-white font-semibold text-base hover:bg-red-600 transition">
            PROCEED TO CHECKOUT
          </button>
        </div>

        {/* Promo Code Section */}
        <div className="flex-1">
          <p className="text-gray-700 text-lg">If you have a promo code, Enter it here</p>
          <div className="flex w-full sm:w-[500px] mt-4 h-14 bg-gray-200">
            <input
              type="text"
              placeholder="promo code"
              className="flex-1 px-3 bg-transparent outline-none text-base"
            />
            <button className="w-28 sm:w-40 h-full bg-black text-white font-medium hover:bg-gray-800 transition">
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
