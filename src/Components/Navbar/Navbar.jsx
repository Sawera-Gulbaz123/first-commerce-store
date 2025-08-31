import React, { useContext, useState } from 'react'
import logo from "../Assets/logo.png"
import cart_icon from '../Assets/cart_icon.png'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../Context/ShopContext'

export default function Navbar() {
  const [menu, setMenu] = useState("shop")
  const { totalCartItems } = useContext(ShopContext)

  return (
    <div className="flex justify-around items-center p-4 shadow-md">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img src={logo} alt="not found" className="w-12 h-12 object-contain" />
        <p className="text-slate-700 text-3xl font-semibold">
          Shopping<span className="text-red-500 font-bold">Spree</span>
        </p>
      </div>

      {/* Menu */}
      <ul className="flex items-center gap-6 text-lg font-medium text-gray-600">
        <li
          onClick={() => setMenu("shop")}
          className="flex flex-col items-center cursor-pointer"
        >
          <Link to="/">Shop</Link>
          {menu === "shop" && <hr className="w-4/5 h-[3px] rounded-lg bg-red-500 border-none" />}
        </li>
        <li
          onClick={() => setMenu("men")}
          className="flex flex-col items-center cursor-pointer"
        >
          <Link to="/men">Men</Link>
          {menu === "men" && <hr className="w-4/5 h-[3px] rounded-lg bg-red-500 border-none" />}
        </li>
        <li
          onClick={() => setMenu("women")}
          className="flex flex-col items-center cursor-pointer"
        >
          <Link to="/women">Women</Link>
          {menu === "women" && <hr className="w-4/5 h-[3px] rounded-lg bg-red-500 border-none" />}
        </li>
        <li
          onClick={() => setMenu("kids")}
          className="flex flex-col items-center cursor-pointer"
        >
          <Link to="/kids">Kids</Link>
          {menu === "kids" && <hr className="w-4/5 h-[3px] rounded-lg bg-red-500 border-none" />}
        </li>
      </ul>

      {/* Login + Cart */}
      <div className="flex items-center gap-8 relative">
        <Link to="/login">
          <button className="w-24 h-12 border border-gray-400 rounded-full text-gray-600 text-lg font-medium hover:bg-gray-100">
            Log<span className="text-red-400">In</span>
          </button>
        </Link>
        <Link to="/cart">
          <img src={cart_icon} alt="not-found" className="w-8 h-8" />
        </Link>
        <div className="absolute right-0 top-0 translate-x-3 -translate-y-2 flex items-center justify-center w-6 h-6 rounded-full bg-red-500 text-white text-sm font-bold">
          {totalCartItems()}
        </div>
      </div>
    </div>
  )
}
