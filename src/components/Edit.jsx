import React, { useEffect, useState } from "react";
import uploadImg from "../assets/upload.png";
import { editProductAPI, getSingleProductAPI } from "../../services/allAPI";

const Edit = ({ toggle }) => {
  const { prodId } = toggle;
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
  const [data, setData] = useState({});
  const [imageStatus, setImageStatus] = useState(false);

  const [preview, setPreview] = useState(uploadImg);
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const token = sessionStorage.getItem("token");
    let reqHeader = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
    const result = await getSingleProductAPI(prodId, reqHeader);
    setData(result.data[0]);
    setProductData(result.data[0]);
    setPreview(result.data[0].productImg);
  };
  const handleEdit = async (e) => {
    e.preventDefault();
    const {
      name,
      brand,
      price,
      countInStock,
      description,
      colors,
      rating,
      productImg,
    } = productData;

    if (
      name &&
      brand &&
      price &&
      countInStock &&
      description &&
      colors &&
      rating
    ) {
      try {
        const reqBody = new FormData();
        reqBody.append("name", name);
        reqBody.append("brand", brand);
        reqBody.append("price", countInStock);
        reqBody.append("description", description);
        reqBody.append("colors", colors);
        reqBody.append("rating", rating);

        if (productImg instanceof File) {
          reqBody.append("productImg", productImg);
        }
        const token = sessionStorage.getItem("token");

        if (token) {
          const reqHeader = {
            Authorization: `Bearer ${token}`,
          };
          const result = await editProductAPI(prodId, reqBody, reqHeader);
          if (result.status == 200) {
            alert("Product Has been Edit successfully");
          } else {
            if (result.response.status == 404) {
              console.log(result.response);
            }
          }
        }
      } catch (err) {
        console.log(err);
      }
    } else {
      alert("Please fill the form completely");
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
      setPreview(data.productImg);
    }
  }, [productData.productImg]);

  return (
    <>
      <div className="w-[60%] border h-[600px] flex flex-col ">
        <div className="flex h-[500px] justify-center items-center ">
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
                className="p-3 border  w-[350px] mr-4"
                value={productData.name || ""}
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

            <div className="flex  mb-[30px]  ">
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
            <div className="">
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
            onClick={handleEdit}
            className="w-[130px] h-[50px] flex justify-center items-center bg-green-800 text-white rounded-b-sm cursor-pointer"
          >
            EDIT
          </button>
        </div>
      </div>
    </>
  );
};

export default Edit;
