import React from "react";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <div className="flex justify-around items-center p-4 ">
      <div className="flex w-[200px] justify-center p-4 border-slate-400 items-center">
        <i class="fa-solid fa-cart-shopping font-bold text-[25px]"></i>
        <p className="font-bold text-2xl">CartMuse</p>
      </div>

      <ul className="flex list-none text-slate-600 w-[300px] justify-around font-bold">
        <Link to={"/"} className="cursor-pointer">
          Home
        </Link>
        <li className="cursor-pointer">About</li>
        <li className="cursor-pointer">SignUp</li>
      </ul>

      <div className="w-[100px] flex justify-around">
        <Link to={"/wishlist"}>
          <i class="fa-solid fa-heart text-red-600 text-[20px]"></i>
        </Link>
        <Link to={"/cart"}>
          <i class="fa-solid fa-cart-shopping font-bold text-[20px]"></i>
        </Link>
      </div>
    </div>
  );
};

export default Header;
