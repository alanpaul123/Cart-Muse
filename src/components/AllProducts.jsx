import React, { useEffect, useState } from "react";
import { getAllProductAPI } from "../../services/allAPI";
import { deleteProductAPI } from "../../services/allAPI";

const AllProducts = ({ toggle }) => {
  const [allProduct, setAllProduct] = useState([]);

  // 👉 Switch to AddProduct when clicked
  useEffect(() => {
    allpro();
  }, []);

  const handleEdit = async (val) => {
    // toggle({ add: false, allPro: false, editPro: true, prodId: null });
    toggle({
      add: false,
      allPro: false,
      editPro: true,
      prodId: val, // ✅ Set the ID here
    });
  };

  const allpro = async () => {
    const token = sessionStorage.getItem("token");
    let reqHeader = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
    let result = await getAllProductAPI(reqHeader);

    console.log(result);
    setAllProduct(result.data);
    console.log(result);
  };

  const handleDelete = async (id) => {
    console.log(id);
    const token = sessionStorage.getItem("token");
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    const result = await deleteProductAPI(id, reqHeader);
    if (result.status == 200) {
      alert("Product Has been Deleted");
      setAllProduct((prev) => prev.filter((item) => item._id != id));
    }
  };
  

  return (
    <div className="w-[70%] border p-8">
      <div className="flex justify-around flex-wrap">
        {allProduct.map((item) => (
          <div key={item._id} className="w-[250px] h-[300px] border">
            <img src={item.productImg} className="w-[100%] h-[40%]" alt="" />
            <p className="text-center mt-[20px] text-2xl">{item.name}</p>
            <div className="flex justify-center flex-col items-center">
              <button
                className="w-[200px] bg-black text-white h-[40px] mt-[20px] cursor-pointer"
                onClick={() => handleEdit(item._id)}
              >
                Edit item
              </button>
              <button
                onClick={(e) => handleDelete(item._id)}
                className="w-[200px] bg-red-800 text-white h-[40px] mt-[20px] cursor-pointer"
              >
                Delete Item
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllProducts;
