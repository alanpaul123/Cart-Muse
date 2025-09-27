import React, { useState } from "react";
import { loginAPI } from "../../services/allAPI";
import { useNavigate } from "react-router-dom";

const Login = ({ isLogin }) => {
  const navigate = useNavigate("");
  const handleSwitch = () => {
    isLogin(false);
  };
  const [userData, setUserData] = useState({ email: "", password: "" });
  const handleLogin = async (e) => {
    e.preventDefault();
    if (userData.email && userData.password) {
      try {
        const result = await loginAPI(userData);
        if (result.status == 200) {
          console.log(result);
          alert(
            `Hello ${result.data.existingUser.username} .Welcme to the main website`
          );
          sessionStorage.setItem("user", result.data.existingUser);
          sessionStorage.setItem("token", result.data.token);
          setUserData({ email: "", password: "" });
          navigate("/");
        } else {
          if (result.response.status == 404) {
            alert(result.response.data);
            setUserData({ email: "", password: "" });
          }
        }
      } catch (err) {
        console.log(err);
      }
    } else {
      alert("Please fill the form completely");
    }
  };
  return (
    <div className="w-[30%] h-[400px] p-5">
      <h2 className="text-[40px] ">Create an Account</h2>
      <p className="font-bold mt-[20px] ">Enter your Details here</p>
      <form
        action=""
        className="mt-[20px] flex flex-col justify-center items-center w-[100%]"
      >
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
      </form>
      <div className="w-[100%] flex justify-between">
        <button
          onClick={handleLogin}
          className="w-[140px] h-[40px] bg-red-700 text-white radius-[10px]"
        >
          Login
        </button>
        <p>Forget Password?</p>
      </div>
      <p className="text-center mt-[40px]">
        Don't have an account ?
        <span onClick={() => handleSwitch()} className="cursor-pointer">
          {" "}
          SignUp
        </span>
      </p>
    </div>
  );
};

export default Login;
