import React, { useState } from "react";
import SideBar from "../components/SideBar";
import { AddProduct } from "../components/AddProduct";
import AllProducts from "../components/AllProducts";
import Edit from "../components/Edit";

const Dashboard = () => {
  const [toggle, setToggle] = useState({
    add: false,
    allPro: true,
    editPro: false,
    prodId: null,
  });

  return (
    <div className="flex gap-[40px] justify-center">
      <SideBar setToggle={setToggle} />

      {toggle.add && <AddProduct toggle={setToggle} />}
      {toggle.allPro && <AllProducts toggle={setToggle} />}
      {toggle.editPro && <Edit toggle={toggle} />}
      {/* {toggle.editPro && } */}

      {/* <Edit /> */}
    </div>
  );
};

export default Dashboard;
