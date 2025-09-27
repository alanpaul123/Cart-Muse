import React, { useEffect } from "react";
import { useState } from "react";
import controller from "../assets/controller.png";
import Page from "../components/Page";
import { productData } from "../MainImage";
import { Form, useParams } from "react-router-dom";
import {
  addToWishlistAPI,
  checkProductAPI,
  getSingleProductAPI,
  itemInWishlistAPI,
  removeProductCartAPI,
  removeWishlistAPI,
} from "../../services/allAPI";
import { addToCartAPI, decreaseCartAPI } from "../../services/allAPI";

const ProductInfo = () => {
  const [data, setData] = useState([]);
  const testArr = data.rating ? new Array(data.rating).fill(0) : [];
  const [qty, setQty] = useState();
  const [itemInCart, setItemInCart] = useState(false);
  const [itemInWishlist, setItemInWishlist] = useState(false);
  const [mainArr, setMainArr] = useState([]);
  const { id } = useParams();
  useEffect(() => {
    getProductInfo(id);
    checkItem(id);
    checkItemInWishlist(id);
  }, []);
  const getProductInfo = async () => {
    console.log(id);
    const token = sessionStorage.getItem("token");
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    const result = await getSingleProductAPI(id, reqHeader);
    setData(result.data[0]);
  };
  console.log();
  const addToCart = async (id) => {
    // const reqBody = new FormData();
    // reqBody.append("productId", id);
    const reqBody = { productId: id };
    const token = sessionStorage.getItem("token");
    const reqHeader = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
    const result = await addToCartAPI(reqBody, reqHeader);
    if (result.status == 200) {
      setQty(result.data.cartItem.find((item) => item.product == id).quantity);
      setItemInCart(true);
      if (qty > 1) {
        alert("Item is being increased");
      } else if (qty == 1) {
        alert("Item is added to cart");
      }
    }
  };

  const decItem = async (id) => {
    const reqBody = { productId: id };
    const token = sessionStorage.getItem("token");
    const reqHeader = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
    const result = await decreaseCartAPI(reqBody, reqHeader);
    if (result.status == 200) {
      setQty(
        result.data.cartItem.find((item) => item.product == id)
          ? result.data.cartItem.find((item) => item.product == id)?.quantity
          : 0
      );
      console.log(result);
      console.log(qty);
      if (qty <= 1) {
        setItemInCart(false);
        alert("product has been removed from cart");
      } else if (qty > 1) {
        alert("Product is being decrease from cart");
      }
    }
  };

  const checkItem = async (id) => {
    const reqBody = {
      productId: id,
    };
    const token = sessionStorage.getItem("token");
    const reqHeader = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    const result = await checkProductAPI(reqBody, reqHeader);
    if (result.status == 200) {
      console.log(result.data);
      setQty(result.data.quantity);

      if (result.data == false) {
        setItemInCart(false);
      } else {
        setItemInCart(true);
      }
    }
    console.log(result);
  };

  const removeItem = async (id) => {
    const reqBody = {
      productId: id,
    };
    const token = sessionStorage.getItem("token");
    const reqHeader = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    const result = await removeProductCartAPI(reqBody, reqHeader);
    console.log(result);
    if (result.status == 200) {
      alert("Product has been removed From Cart");
      setItemInCart(false);
    }
  };

  const addToWishlist = async (id) => {
    const reqBody = {
      productId: id,
    };
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const result = await addToWishlistAPI(reqBody, reqHeader);
      if (result.status == 200) {
        alert("Product has been added to wishlist");
        setItemInWishlist(true);
      }
    }
  };

  const removeFromWishlist = async (id) => {
    const reqBody = {
      productId: id,
    };
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const result = await removeWishlistAPI(reqBody, reqHeader);
      if (result.status == 200) {
        alert("Item has been removed from wishlist ");
        setItemInWishlist(false);
      }
    }
  };

  const checkItemInWishlist = async (id) => {
    const reqBody = {
      productId: id,
    };
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      const result = await itemInWishlistAPI(reqBody, reqHeader);
      if (result.status == 200) {
        setItemInWishlist(result.data);
      }
    }
  };

  return (
    <div>
      <div className="flex w-[80%] m-auto mt-[20px] justify-around">
        {/* ---------------Border-------------------- */}
        <div className="w-[50%] flex justify-center items-center  bg-gray-200">
          <img src={data.productImg} className="w-[60%] h-[60%]" alt="" />
        </div>

        <div className="w-[40%] ">
          <p className="text-[25px] text-slate-700">{data.name}</p>
          <div className="flex gap-[20px] mt-[15px]">
            <div>
              {testArr.map(() => (
                <i class="fa-solid fa-star text-yellow-500"></i>
              ))}
            </div>

            {/* --------- */}
            <p>(150 reviews)</p>
            {/* ///////////// */}
            <p className="text-green-700 font-bold">In stock</p>
          </div>

          {/* ------------------------------------- */}
          <p className="text-[23px] text-slate-500 mt-[15px]">$ {data.price}</p>
          {/*---------------------------------- */}
          <p className="mt-[10px] w-[60%]">{data.description}</p>
          {/*--------------------------------------------- */}
          <hr className="w-[90%]  text-slate-700 mt-[20px]" />
          {/* ---------------Colors-------------------------- */}
          <div className="flex gap-[30px] items-center mt-[15px]">
            <p className="text-slate-600 text-[18px] font-bold">Colors: </p>
            <div className="flex gap-[10px]">
              <div
                className={`w-[20px] h-[20px] bg-slate-500  rounded-full`}
              ></div>
              <div className="w-[20px] h-[20px] bg-red-700  rounded-full"></div>
            </div>
          </div>
          {/* -------------Increae and decrease button---------------- */}
          <div className="flex gap-[25px] items-center mt-[20px]">
            {itemInCart && (
              <div className="w-[200px] h-[50px] flex border border-slate-500  rounded overflow-hidden">
                <div
                  onClick={() => decItem(id)}
                  className="h-full w-[25%] flex justify-center items-center border-r border-gray-600 cursor-pointer"
                >
                  <p className="text-[20px]">-</p>
                </div>

                <div className="h-full w-[50%] flex justify-center items-center">
                  <p className="text-[20px]">{qty}</p>
                </div>

                <div
                  onClick={() => addToCart(id)}
                  className="h-full w-[25%] flex justify-center items-center bg-red-600 text-white font-bold border-l border-gray-300 cursor-pointer"
                >
                  <p className="text-[20px]">+</p>
                </div>
              </div>
            )}

            {/*--------------  */}
            {!itemInCart ? (
              <button
                onClick={() => addToCart(id)}
                className="flex justify-center items-center w-[150px] h-[45px] bg-blue-400 text-white rounded-[2px] font-bold cursor-pointer"
              >
                Add to Cart
              </button>
            ) : (
              <button
                onClick={() => removeItem(id)}
                className="flex justify-center items-center w-[150px] h-[45px]  text-white rounded-[2px] font-bold cursor-pointer bg-red-600"
              >
                Remove Item
              </button>
            )}

            {/* ------------------------------------------------------- */}
            {/*WISHLIST */}
            {itemInWishlist ? (
              <button
                onClick={() => removeFromWishlist(id)}
                className="w-[60px] h-[40px] flex justify-center items-center font-bold bg-black text-white cursor-pointer"
              >
                <i class="fa-solid fa-heart-circle-minus"></i>
              </button>
            ) : (
              <button
                onClick={() => addToWishlist(id)}
                className="w-[60px] h-[40px] flex justify-center items-center font-bold bg-red-600 text-white cursor-pointer "
              >
                <i class="fa-regular fa-heart"></i>
              </button>
            )}
          </div>

          {/*--------------------Freee Delivery----------------------- */}
          <div className="w-[80%] mt-[80px] border border-gray-600 rounded overflow-hidden">
            {/* First Item */}
            <div className="w-full h-[130px] flex items-center p-5 gap-[30px] border-b border-gray-600">
              <div>
                <i className="fa-solid fa-truck text-[40px]"></i>
              </div>
              <div className="w-[90%]">
                <p className="mb-[10px] font-bold text-[18px]">Free Delivery</p>
                <p className="underline">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>

            {/* Second Item */}
            <div className="w-full h-[130px] flex items-center p-5 gap-[30px]">
              <div>
                <i className="fa-solid fa-arrows-rotate text-[40px]"></i>
              </div>
              <div className="w-[90%]">
                <p className="mb-[10px] font-bold text-[18px]">
                  Return Delivery
                </p>
                <p className="underline">
                  Free 30 Days Delivery Returns. Details
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <Page arr={productData.slice(0, 4)} /> */}
    </div>
  );
};

export default ProductInfo;
