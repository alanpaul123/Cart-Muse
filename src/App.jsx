import { useState } from "react";
import Home from "./Pages/Home";
import Header from "./components/Header";
import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Auth from "./Pages/Auth";
import ProductInfo from "./Pages/ProductInfo";
import "./App.css";
import Cart from "./Pages/Cart";
import Dashboard from "./Pages/Dashboard";
import Wishlist from "./Pages/Wishlist";
function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/auth" element={<Auth />}></Route>
        <Route path="/product/:id" element={<ProductInfo />}></Route>
        <Route path="/cart" element={<Cart />}></Route>
        <Route path="/dashboard" element={<Dashboard />}></Route>
        <Route path="/wishlist" element={<Wishlist />}></Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
