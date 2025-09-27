import React from "react";
import iphone from "../assets/iphone.png";
import Page from "../components/Page";
import { useState, useEffect } from "react";
import { productData } from "../MainImage.js";
import { getAllProductAPI } from "../../services/allAPI.js";

const Home = () => {
  const [arr, setArr] = useState(productData.slice(1, 5));
  const [mainArr, setMainArr] = useState(productData);
  const [iconArr, setIconArr] = useState([
    {
      icons: <i className="fa-solid fa-truck text-[40px] mb-5"></i>,
      t1: "FREE AND FAST DELIVERY",
      t2: "Free delivery for all orders over $140",
    },
    {
      icons: <i className="fa-solid fa-headphones text-[40px] mb-5"></i>,
      t1: "24/7 CUSTOMER SERVICE",
      t2: "Friendly 24/7 customer support",
    },
    {
      icons: <i className="fa-solid fa-check text-[40px] mb-5"></i>,
      t1: "MONEY BACK GUARANTEE",
      t2: "We return money within 30 days",
    },
  ]);
  const [allProduct, setAllProduct] = useState([]);
  useEffect(() => {
    getAllData();
  }, []);

  const getAllData = async () => {
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      const result = await getAllProductAPI(reqHeader);
      console.log(result);
      setAllProduct(result.data);

      console.log(result);
    }
  };

  return (
    <>
      <div className="w-[80%] border h-[70vh] m-auto mt-5 bg-black flex justify-around items-center">
        <div>
          <p className="text-white text-[30px]">Iphone 14 Series</p>
          <p className="text-white text-[70px] font-bold">
            Up to 10% <br></br> off Voucher
          </p>
          <p className="text-white text-[25px] mt-[20px] underline underline-offset-8">
            Shop now
          </p>
        </div>

        <div>
          <img className="" src={iphone} alt="" />
        </div>
      </div>
      <div>
        <Page arr={allProduct} />
        {/* <div className="w-[80%] m-auto">
          <p>This Month</p>
          <p>Best Selling Products</p>
        </div> */}
        <Page arr={allProduct} />
        {/* -----------------Space------------------------- */}

        <div className="bg-black w-[70%] m-auto h-[65vh] flex justify-around items-center mt-[100px] ">
          <div className="">
            <p className="text-green-500 font-bold">Categories</p>
            <p className="text-[50px] text-white font-bold">
              Enhance Your <br /> Music Experince{" "}
            </p>
            <div className="flex gap-[20px]">
              <div className="w-[90px] h-[90px] rounded-full bg-white flex justify-center items-center mt-4">
                <p className="text-center font-bold p-4">
                  23 <br /> hours
                </p>
              </div>

              <div className="w-[90px] h-[90px] rounded-full bg-white flex justify-center items-center mt-4">
                <p className="text-center font-bold p-4">
                  05 <br /> days
                </p>
              </div>

              <div className="w-[90px] h-[90px] rounded-full bg-white flex justify-center items-center mt-4">
                <p className="text-center font-bold p-4">59 minutes</p>
              </div>

              <div className="w-[90px] h-[90px] rounded-full bg-white flex justify-center items-center mt-4">
                <p className="text-center font-bold p-4">35 seconds</p>
              </div>
            </div>
            <button className="w-[150px] h-[50px] rounded-[10px] flex justify-center items-center bg-green-600 text-white font-bold mt-7">
              Add To Cart
            </button>
          </div>

          <div className="pimg w-[45%] h-[100%] flex items-center">
            <img
              src="https://www.jbl.com/on/demandware.static/-/Library-Sites-SharedLibrary-JB/default/dw2a4d57a1/glp/portables-emea-ccpi-v2/images/main-products/boombox3.png"
              className="w-[100%] h-[80%]"
              alt=""
            />
          </div>
        </div>
        {/* //////////////////// */}

        <div className="w-[70%] m-auto  mt-[100px] flex justify-around ">
          {/* /// */}
          {iconArr.map((cus) => (
            <div className="w-[400px] h-[200px] border p-5 flex items-center justify-center flex-col rounded-[10px]">
              {cus.icons}
              <p className="font-bold mb-2">{cus.t1}</p>
              <p>{cus.t2}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
