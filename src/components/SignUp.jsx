import React, { useState } from "react";
import { registerAPI } from "../../services/allAPI";
import { useNavigate } from "react-router-dom";

const SignUp = ({ isLogin }) => {
  const navigate = useNavigate();
  const handleSwitch = () => {
    isLogin(true);
  };

  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const handleRegister = async (e) => {
    e.preventDefault();
    if (userData.username && userData.email && userData.password) {
      try {
        const result = await registerAPI(userData);
        console.log(result);
        if (result.status == 200) {
          alert(`hello  ${result.data.username} Please login To Continue`);
          setUserData({ username: "", email: "", password: "" });
          isLogin(true);
        } else {
          if (result.response.status == 404) {
            alert(result.response.data);
            setUserData({ username: "", email: "", password: "" });
          }
        }
      } catch (err) {
        console.log(err);
      }
    } else {
      alert("Please Fill the form completely");
    }
  };

  return (
    <div className="w-[30%] h-[600px] p-5">
      <h2 className="text-[40px] ">Create an Account</h2>
      <p className="font-bold mt-[20px] ">Enter your Details below</p>
      <form
        action=""
        className="mt-[20px] flex flex-col justify-center items-center w-[100%]"
      >
        <input
          type="text"
          placeholder="Name"
          className="focus:outline-none focus:ring-0 w-[100%] h-[50px] border-b border-b-slate-600 p-4 mb-6 "
          value={userData.username}
          onChange={(e) =>
            setUserData({ ...userData, username: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Email or Phone Number"
          className="focus:outline-none focus:ring-0 w-[100%] h-[50px] border-b border-b-slate-600 p-4 mb-6"
          value={userData.email}
          onChange={(e) => setUserData({ ...userData, email: e.target.value })}
        />
        <input
          type="text"
          placeholder="Password"
          className="focus:outline-none focus:ring-0 w-[100%] h-[50px] border-b border-b-slate-600 p-4 mb-6"
          value={userData.password}
          onChange={(e) =>
            setUserData({ ...userData, password: e.target.value })
          }
        />
        <button
          onClick={handleRegister}
          className="w-[100%] bg-red-700 text-white  h-[50px] flex items-center justify-center mt-[10px] cursor-pointer"
        >
          Create an Account
        </button>
        <button className="w-[100%] border  h-[50px] flex items-center justify-center mt-[10px] gap-[10px] cursor-pointer">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/2048px-Google_%22G%22_logo.svg.png"
            alt=""
            className="w-[30px] h-[30px]"
          />
          Sign up with Google
        </button>
      </form>
      <p className="font-bold mt-[25px] text-center text-slate-700">
        Aldready have an account ?{" "}
        <span onClick={() => handleSwitch()} className="cursor-pointer">
          Login
        </span>
      </p>
    </div>
  );
};

export default SignUp;
