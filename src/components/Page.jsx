import React, { useState } from "react";
import BoxImage from "./BoxImage";
import { Link } from "react-router-dom";

function Page({ arr }) {
  return (
    <div className="w-[80%]  m-auto mt-10 mb-4 p-4 ">
      <div className="">
        <p className="text-red-700 text-[30px] font-bold mt-4 mb-4">Today's</p>
        <p className="text-slate-800 tracking-[2px] text-[25px] font-bold mt-4 mb-4">
          Flash Sales
        </p>
      </div>
      <div className="flex flex-wrap justify-around">
        {arr.map((box) => (
          <BoxImage box={box} />
        ))}
      </div>

      <div className="flex justify-center mt-10 ">
        <button className="w-[250px] h-[50px] bg-red-600 font-bold text-white flex  justify-center items-center cursor-pointer">
          View Products
        </button>
      </div>
    </div>
  );
}

export default Page;
