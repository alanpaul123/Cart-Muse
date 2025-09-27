import React, { useEffect, useState } from "react";
import uploadImg from "../assets/upload.png";
import { addProductAPI } from "../../services/allAPI";


export const AddProduct = () => {
  // 👉 Switch to AllProducts when clicked
  const [preview, setPreview] = useState(uploadImg);
  const [imageStatus, setImageStatus] = useState(false);
  const [productData, setProductData] = useState({
    name: "",
    brand: "",
    price: "",
    countInStock: "",
    description: "",
    colors: "",
    rating: "",
    productImg: "",
  });
  const addProduct = async (e) => {
    e.preventDefault();
    if (
      productData.name &&
      productData.brand &&
      productData.price &&
      productData.countInStock &&
      productData.description &&
      productData.colors &&
      productData.rating &&
      productData.productImg
    ) {
      try {
        const reqBody = new FormData();
        reqBody.append("name", productData.name);
        reqBody.append("brand", productData.brand);
        reqBody.append("price", productData.price);
        reqBody.append("countInStock", productData.countInStock);
        reqBody.append("description", productData.description);
        reqBody.append("colors", productData.colors);
        reqBody.append("rating", productData.rating);
        reqBody.append("productImg", productData.productImg);
        const token = sessionStorage.getItem("token");

        if (token) {
          const reqHeader = {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          };
          const result = await addProductAPI(reqBody, reqHeader);
          if (result.status == 200) {
            alert("Product has been successfully added ");
            setProductData({
              name: "",
              brand: "",
              price: "",
              countInStock: "",
              description: "",
              colors: "",
              rating: "",
              productImg: "",
            });
            console.log(result);
          } else {
            if (result.response.status == 404) {
              alert(result.response.data);
              setProductData({
                name: "",
                brand: "",
                price: "",
                countInStock: "",
                description: "",
                colors: "",
                rating: "",
                productImg: "",
              });
            }
          }
        }
      } catch (err) {
        console.log(err);
      }
    } else {
      alert("Please fill In the form completely");
    }
  };

  useEffect(() => {
    if (
      productData.productImg.type == "image/jpg" ||
      productData.productImg.type == "image/png" ||
      productData.productImg.type == "image/jpeg"
    ) {
      setImageStatus(true);
      setPreview(URL.createObjectURL(productData.productImg));
    } else {
      setImageStatus(false);
      setPreview(uploadImg);
      setProductData({ ...productData, productImg: "" });
    }
  }, [productData.productImg]);

  return (
    <>
      <div className="w-[60%] border h-[600px] flex flex-col">
        <div className="flex h-[500px] justify-center items-center">
          <div>
            <label>
              <img
                src={preview}
                alt=""
                className="w-[200px] h-[200px] cursor-pointer"
                id="image"
              />
              <input
                type="file"
                onChange={(e) =>
                  setProductData({
                    ...productData,
                    productImg: e.target.files[0],
                  })
                }
              />
            </label>
            {!imageStatus && (
              <p className="text-red-600 font-bold">
                Image Should be of type jpg,jpeg,png{" "}
              </p>
            )}
          </div>

          <div>
            <div className="flex mb-[30px]">
              <input
                type="text"
                placeholder="Product Name"
                className="p-3 border w-[350px] mr-4"
                value={productData.name}
                onChange={(e) =>
                  setProductData({ ...productData, name: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Brand"
                className="p-3 border w-[350px]"
                value={productData.brand}
                onChange={(e) =>
                  setProductData({ ...productData, brand: e.target.value })
                }
              />
            </div>

            <div className="flex mb-[30px]">
              <input
                type="text"
                placeholder="Price"
                className="p-2 border w-[350px] mr-4"
                value={productData.price}
                onChange={(e) =>
                  setProductData({ ...productData, price: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Count In Stock"
                className="p-2 border w-[350px]"
                value={productData.countInStock}
                onChange={(e) =>
                  setProductData({
                    ...productData,
                    countInStock: e.target.value,
                  })
                }
              />
            </div>

            <div className="flex mb-[30px]">
              <input
                type="text"
                placeholder="Description"
                className="p-2 border w-[350px] mr-4"
                value={productData.description}
                onChange={(e) =>
                  setProductData({
                    ...productData,
                    description: e.target.value,
                  })
                }
              />
              <input
                type="text"
                placeholder="Colors"
                className="p-2 border w-[350px]"
                value={productData.colors}
                onChange={(e) =>
                  setProductData({ ...productData, colors: e.target.value })
                }
              />
            </div>

            <div>
              <input
                type="text"
                placeholder="Rating"
                className="p-2 border w-[350px]"
                value={productData.rating}
                onChange={(e) =>
                  setProductData({ ...productData, rating: e.target.value })
                }
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end w-[90%]">
          <button
            onClick={addProduct}
            className="bg-green-800 text-white p-2 w-[130px] h-[50px] flex justify-center items-center cursor-pointer"
          >
            Create
          </button>
        </div>
      </div>
    </>
  );
};
