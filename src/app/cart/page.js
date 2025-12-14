"use client";
import { useEffect, useState } from "react";
import ProductCard from "../proudectcard";
import Header from "../header";
import Footer from "../footer";

/* المنتجات */
import deskManager from "@/app/data/products/prodects-deskManger.json";
import desks from "@/app/data/products/products-desk.json";
import chairs from "@/app/data/products/products-Chairs.json";
import work from "@/app/data/products/prodects-work.json";
import meeting from "@/app/data/products/prodects-meeting.json";
import Link from "next/link";

export default function CartPage() {
  const [cart, setCart] = useState([]);

  /* كل المنتجات في Array واحدة */
  const allProducts = [
    ...deskManager,
    ...desks,
    ...chairs,
    ...work,
    ...meeting,
  ];

  /* جلب الـ IDs من localStorage */
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  /* تحويل IDs → Products */
  const cartProducts = cart
    .map((id) => allProducts.find((p) => p.id === id))
    .filter(Boolean);

  /* تفريغ السلة */
  function handelcl() {
    localStorage.removeItem("cart");
    setCart([]);
  }

  return (
    <>
      <Header />

      {/* العنوان */}
      <div
        className="flex flex-col items-center text-center my-10"
        style={{ paddingTop: "50px", marginBottom: "50px" }}
      >
        <h2 className="text-4xl font-bold mb-4">السلة</h2>

        <div className="flex items-center w-full justify-center pt-2">
          <div className="h-[2px] bg-red-500/40 w-1/4 mr-2"></div>
          <div className="w-2.5 h-2.5 bg-red-600 rotate-45 mx-[3px] rounded-sm shadow-md"></div>
          <div className="h-[2px] bg-red-500/40 w-1/4 ml-2"></div>
        </div>
      </div>

      {/* المنتجات */}
      <div className="flex flex-wrap justify-evenly">
        {cartProducts.length === 0 ? (
          
          <div className="flex items-center flex-col  "><p className="text-3xl font-black text-red-700" style={{ marginBottom: "100px" }}>السلة فارغه اذهب للتسوق و املها</p>
          <Link href="/">
          <button className="bg-red-700 w-52 h-10 text-xl font-bold rounded-2xl cursor-pointer flex justify-center items-center text-white mx-auto my-8">اذهب للتسوق</button></Link>
          </div>
        ) :( 
          cartProducts.map((p, i) => (
                  <ProductCard key={i} product={p} />
                ))
              )}
      </div>

      {/* زر تفريغ السلة */}
      {cartProducts.length > 0 && (
        <button
          onClick={handelcl}
         
          className="bg-red-700 w-52 h-10 text-xl font-bold rounded-2xl cursor-pointer flex justify-center items-center text-white mx-auto my-8"
        style={{margin:"40px auto"}}
        >
          تفريغ السل
        </button>
      )}

      <Footer />
    </>
  );
}
