import server from "./server";
import commonAPI from "./commonAPI";

// Register
export const registerAPI = async (reqBody) => {
  return await commonAPI("POST", `${server}/register`, reqBody);
};
// Login
export const loginAPI = async (reqBody) => {
  return await commonAPI("POST", `${server}/login`, reqBody);
};

// All Products
export const getAllProductAPI = async (reqHeader) => {
  return await commonAPI("GET", `${server}/product/all`, "", reqHeader);
};

// Add Product
export const addProductAPI = async (reqBody, reqHeader) => {
  return await commonAPI("POST", `${server}/product/add`, reqBody, reqHeader);
};

//Get Individual Product
export const getSingleProductAPI = async (prodId, reqHeader) => {
  return await commonAPI(
    `GET`,
    `${server}/product/singleProduct/${prodId}`,
    "",
    reqHeader
  );
};

// EDIT Product API
export const editProductAPI = async (proId, reqBody, reqHeader) => {
  return await commonAPI(
    "PUT",
    `${server}/product/${proId}`,
    reqBody,
    reqHeader
  );
};

// Handle Delete API
export const deleteProductAPI = async (prodId, reqHeader) => {
  return await commonAPI(
    "DELETE",
    `${server}/product/delete/${prodId}`,
    "",
    reqHeader
  );
};

// Add To cart API
export const addToCartAPI = async (reqBody, reqHeader) => {
  return commonAPI("POST", `${server}/product/addCart`, reqBody, reqHeader);
};

// Decrese Cart Item
export const decreaseCartAPI = async (reqBody, reqHeader) => {
  return await commonAPI(
    "POST",
    `${server}/product/decCart`,
    reqBody,
    reqHeader
  );
};

// Check Product API
export const checkProductAPI = async (reqBody, reqHeader) => {
  return commonAPI("POST", `${server}/product/checkCart`, reqBody, reqHeader);
};
// Remove Item From cart API
export const removeProductCartAPI = async (reqBody, reqHeader) => {
  return commonAPI(
    "POST",
    `${server}/product/removeProduct`,
    reqBody,
    reqHeader
  );
};

//Get cart Product
export const getCartProductAPI = async (reqHeader) => {
  return await commonAPI("GET", `${server}/product/getAllCart`, "", reqHeader);
};

// Remove cart
export const emptyUserCartAPI = async (reqHeader) => {
  return await commonAPI(
    "DELETE",
    `${server}/product/emptyCart`,
    "",
    reqHeader
  );
};

// Add To wishList
export const addToWishlistAPI = async (reqBody, reqHeader) => {
  return await commonAPI("POST", `${server}/wishlist/add`, reqBody, reqHeader);
};

// Remove wihlist
export const removeWishlistAPI = async (reqBody, reqHeader) => {
  return await commonAPI(
    "DELETE",
    `${server}/wishlist/remove-product`,
    reqBody,
    reqHeader
  );
};

// Empty Wishlist
export const emptyWishlistAPI = async (reqBody, reqHeader) => {
  return await commonAPI(
    "DELETE",
    `${server}/wishlist/empty`,
    reqBody,
    reqHeader
  );
};
// Check if Item in Wishlist

export const itemInWishlistAPI = async (reqBody, reqHeader) => {
  return await commonAPI(
    "POST",
    `${server}/wishlist/itemInWishlist`,
    reqBody,
    reqHeader
  );
};

//Get  all the items in wishlist
export const getWishlistAPI = async (reqHeader) => {
  return await commonAPI("GET", `${server}/wishlist/getItem`, "", reqHeader);
};
