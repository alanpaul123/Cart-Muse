import React, { useState } from "react";
import SignUp from "../components/SignUp";
import Login from "../components/Login";

const Auth = () => {
  const [login, isLogin] = useState(false);
  return (
    <div className="w-[80%] h-[70vh] flex justify-around m-auto mt-[100px] items-center">
      <div className="w-[60%] h-[100%]">
        <img
          src="https://www.reliablesoft.net/wp-content/uploads/2017/07/homepage-seo-ecommerce.jpg"
          alt=""
          className="w-[100%] h-[100%]"
        />
      </div>
      {login ? <Login isLogin={isLogin} /> : <SignUp isLogin={isLogin} />}
    </div>
  );
};

export default Auth;
