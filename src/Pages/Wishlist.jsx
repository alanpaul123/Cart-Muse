import React, { useState } from "react";
import { useEffect } from "react";
import {
  addToCartAPI,
  getWishlistAPI,
  removeWishlistAPI,
} from "../../services/allAPI";

const Wishlist = () => {
  useEffect(() => {
    getProducts();
  }, []);

  const [items, setItems] = useState([]);

  const getProducts = async () => {
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const result = await getWishlistAPI(reqHeader);
      if (result.status == 200) {
        setItems(result.data.wishlistItem);
        console.log(result.data.wishlistItem);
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
        getProducts();
      }
    }
  };

  const addToCart = async (id) => {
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
        alert("Item has been added to cart");
        removeFromWishlist(id);
        getItem();
      }
    }
  };

  return (
    <div className="w-[80%] h-[700px] border m-auto flex-wrap flex justify-around">
      {/*  */}

      {items.map((item) => (
        <div className="border w-[21%] h-[350px] p-4 mt-[30px]">
          <img
            src={item.productItem.productImg}
            alt={item.productItem.productImg}
            className="w-[100%] h-[50%]"
          />

          <p className="mt-[30px] text-[19px] font-bold text-center">
            {item.productItem.name}
          </p>

          <div className="flex justify-around items-center mt-[20px]">
            <button
              onClick={() => addToCart(item.product)}
              className="w-[70px] h-[40px] flex justify-center items-center bg-red-600 cursor-pointer"
            >
              <i class="fa-solid fa-cart-shopping text-white"></i>
            </button>
            <button
              onClick={() => removeFromWishlist(item.product)}
              className="w-[70px] h-[40px] flex justify-center items-center bg-black cursor-pointer"
            >
              <i class="fa-solid fa-heart-circle-minus text-white"></i>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Wishlist;
