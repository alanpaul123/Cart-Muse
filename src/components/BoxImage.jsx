import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

function BoxImage({ box }) {
  const [arr, setArr] = useState([1, 2, 3, 4]);

  return (
    <>
      <div className="w-[21%] h-[400px] rounded-[10px] relative mt-4">
        <img src={box.productImg} alt="" className="h-[170px] m-auto w-[80%]" />
        <i class="fa-solid fa-heart cursor-pointer absolute text-red-700 top-[20px] text-[20px] right-10"></i>
        <p className="font-bold mt-4 ">{box.name}</p>
        <p className="text-red-500 mt-3">
          ${box.price}{" "}
          {/* <span className=" text-slate-600 line-through ml-3">
          $ {box.oldPrice}
        </span> */}
        </p>
        <div className="mt-2">
          {arr.map(() => (
            <i class="fa-solid fa-star text-yellow-500"></i>
          ))}
        </div>
        <Link
          to={`product/${box._id}`}
          className="bg-black m-auto mt-10 w-[100%] h-[40px] flex justify-center items-center text-white font-bold cursor-pointer"
        >
          View Product
        </Link>
      </div>
    </>
  );
}

export default BoxImage;
