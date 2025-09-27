import React from "react";

const SideBar = ({ setToggle }) => {
  const swap = (a) => {
    if (a == "add") {
      setToggle({ add: true, allPro: false, editPro: false, prodId: null });
    }
    if (a == "all") {
      setToggle({ add: false, allPro: true, editPro: false, prodId: null });
    }
  };
  return (
    <>
      <div className="w-[300px] border ">
        <div
          className="w-[100%] h-[120px] flex justify-center items-center border-b-1 cursor-pointer hover:bg-amber-950 hover:text-amber-50 transition-all duration-200"
          onClick={() => swap("add")}
        >
          <p>Add New Products</p>
        </div>
        <div
          className="w-[100%] h-[120px] flex justify-center items-center border-b-1 cursor-pointer hover:bg-amber-950 hover:text-amber-50 transition-all duration-200"
          onClick={() => swap("all")}
        >
          <p>All Produtcs</p>
        </div>
        <div className="w-[100%] h-[120px] flex justify-center items-center border-b-1 cursor-pointer hover:bg-amber-950 hover:text-amber-50 transition-all duration-200">
          <p>Categories</p>
        </div>
        <div className="w-[100%] h-[120px] flex justify-center items-center border-b-1 cursor-pointer hover:bg-amber-950 hover:text-amber-50 transition-all duration-200">
          <p>All Users</p>
        </div>
      </div>
    </>
  );
};

export default SideBar;
