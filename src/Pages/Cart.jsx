import React, { useEffect, useState } from "react";
import {
  addToCartAPI,
  decreaseCartAPI,
  emptyUserCartAPI,
  getCartProductAPI,
} from "../../services/allAPI";
const Cart = () => {
  useEffect(() => {
    getAllItems();
  }, []);

  const [allCart, setAllCart] = useState([]);

  const getAllItems = async () => {
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      const result = await getCartProductAPI(reqHeader);
      console.log(result);
      if (result.status == 200) {
        console.log(result.data.cartItem);
        setAllCart(result.data.cartItem);
      }
    }
  };

  const decItem = async (id) => {
    const reqBody = {
      productId: id,
    };
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      const result = await decreaseCartAPI(reqBody, reqHeader);
      if (result.status == 200) {
        getAllItems();
      }
      console.log(result);
    }
  };

  const addItem = async (id) => {
    const reqBody = {
      productId: id,
    };
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      const result = await addToCartAPI(reqBody, reqHeader);
      if (result.status == 200) {
        getAllItems();
      }
    }
  };

  const subTotal = allCart.reduce(
    (acc, item) => acc + item.productDetails.price * item.quantity,
    0
  );

  const emptyCart = async () => {
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      const result = await emptyUserCartAPI(reqHeader);
      if (result.status == 200) {
        alert("items in cart has been removed");
        setAllCart([]);
      }
    }
  };

  return (
    <>
      <div className="flex justify-center mt-10">
        <table className="w-[70%] border border-slate-500 border-collapse">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-slate-500 p-3">Product</th>
              <th className="border border-slate-500 p-3">Price</th>
              <th className="border border-slate-500 p-3">Quantity</th>
              <th className="border border-slate-500 p-3">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {/* The main Divs */}
            {allCart.map((box) => (
              <tr>
                <td className="border border-slate-500 p-4">
                  <div className="flex justify-center items-center gap-5">
                    <img
                      src={box.productDetails.productImg}
                      className="w-[50px] h-[50px] object-cover"
                      alt="LCD Monitor"
                    />
                    <p className="font-medium">{box.productDetails.name}</p>
                  </div>
                </td>
                <td className="border border-slate-500 p-4">
                  <p className="text-center text-[18px] font-bold">
                    ${box.productDetails.price}
                  </p>
                </td>
                <td className="border border-slate-500 p-4">
                  {/* Increase and decrease button */}
                  <div className="flex items-center justify-center">
                    <div className="w-[150px] h-[50px] flex border border-slate-500  rounded overflow-hidden">
                      <div
                        className="h-full w-[25%] flex justify-center items-center border-r border-gray-600 cursor-pointer"
                        onClick={() => decItem(box.product)}
                      >
                        <p className="text-[20px]">-</p>
                      </div>

                      <div className="h-full w-[50%] flex justify-center items-center">
                        <p className="text-[20px]">{box.quantity}</p>
                      </div>

                      <div
                        className="h-full w-[25%] flex justify-center items-center bg-red-600 text-white font-bold border-l border-gray-300 cursor-pointer"
                        onClick={() => addItem(box.product)}
                      >
                        <p className="text-[20px]">+</p>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="border border-slate-500 p-4">
                  <p className="text-center text-[18px] font-bold">
                    $ {box.productDetails.price * box.quantity}
                  </p>
                </td>
              </tr>
            ))}

            {/* The final  */}

            <tr className="border border-slate-600 ">
              <td className=" p-[30px]">
                <div className="flex justify-center items-center">
                  <button
                    onClick={() => emptyCart()}
                    className="w-[170px] h-[40px] flex justify-center items-center  text-gray-600 border border-slate-700 font-bold cursor-pointer"
                  >
                    Empty Cart
                  </button>
                </div>
              </td>
              <td></td>
              <td></td>
              <td className="p-[30px]">
                <div className="flex justify-center items-center">
                  <button className="w-[170px] h-[50px] border flex justify-center items-center font-bold">
                    Shop More
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex w-[80%] justify-end mt-[40px]">
        <div className="w-[400px] border p-4 border-slate-400">
          <p className="mt-4 mb-5 text-[20px] font-bold">Cart Total</p>
          <div className="flex justify-between mb-[20px]">
            <p className="font-[600]">Subtotal</p>
            <p>$ {subTotal}</p>
          </div>
          <hr className="text-slate-700" />
          <div className="flex justify-between mb-[30px] mt-[20px]">
            <p className="font-[600]">Shipping</p>
            <p>Free</p>
          </div>
          <div className="flex justify-between mb-[20px]">
            <p className="font-[600]">Total: ${subTotal}</p>
            <p>$ {subTotal}</p>
          </div>
          <div className="flex justify-center items-center mt-[40px]">
            <button className="bg-red-700 w-[240px] h-[50px] flex justify-center items-center  text-white font-bold cursor-pointer">
              Process to Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
