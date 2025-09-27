import React from "react";

const Footer = () => {
  return (
    <div className="w-full h-[400px] mt-[100px] bg-black text-white">
      <div className="flex justify-around items-start h-[300px] pt-[100px]">
        <ul className="text-[20px]">
          <li className="font-bold mb-[20px]">Exclusive</li>
          <li className="mb-[10px]">Subscribe</li>
          <li className="mb-[10px]">Get 10% off your code</li>
        </ul>

        <ul className="text-[20px]">
          <li className="font-bold mb-[20px]">
            111 Bijoy Sarani, Dhaka, <br /> DH 1515, Bangladesh.
          </li>
          <li className="mb-[10px]">exclusive@gmail.com</li>
          <li className="mb-[10px]">+88015-88888-9999</li>
        </ul>

        <ul className="text-[20px]">
          <li className="font-bold mb-[20px]">My Account</li>
          <li className="mb-[10px]">Login / Register</li>
          <li className="mb-[10px]">Cart</li>
          <li className="mb-[10px]">Wishlist</li>
          <li className="mb-[10px]">Shop</li>
        </ul>

        <ul className="text-[20px]">
          <li className="font-bold mb-[20px]">Privacy Policy</li>
          <li className="mb-[10px]">Terms Of Use</li>
          <li className="mb-[10px]">FAQ</li>
          <li className="mb-[10px]">Contact</li>
        </ul>
      </div>
      <div className="mt-[70px] font-bold">
        <p className="text-white flex justify-center items-center ">
          &copy; Copyright Rimel 2022. All right reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
