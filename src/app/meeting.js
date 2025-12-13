"use client";
import meeting from "./data/products/prodects-meeting.json";

import ProductCard from "./proudectcard";
import Link from "next/link";
import { useState, useEffect } from "react";

import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';

export default function Meeting() {
const meetingProducts = meeting.slice(0, 5);

    console.log(meetingProducts)

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetch("/products.json");
        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        console.log("DATA:", data);

        // فلترة منتجات الـ Meeting
        const filtered = data.filter(item => item.id.startsWith("meeting"));
        console.log("FILTERED:", filtered);

        // عرض 6 بس
        setProducts(filtered.slice(0, 6));

      } catch (err) {
        console.log("Error:", err);
      }
    };

    getData();
  }, []);

  return (
    <>
      <div>
        <img 
          src="\Gemini_Generated_Image_ex6jorex6jorex6j.png" 
          className="m-8 rounded-2xl" 
          style={{margin:"30px auto", width:'95%'}} 
        />
      </div>

      <div style={{display:"flex", justifyContent:"space-between", margin:"40px"}}>
        <Link href="/meeting">
          <h4 className="text-3xl text-red-600 cursor-pointer hover:translate-x-2 transition">
            المزيد <KeyboardDoubleArrowRightIcon />
          </h4>
        </Link>

        <Link href="/meeting">
          <h2 className="text-4xl text-red-600 cursor-pointer">طربيزات اجتماعات</h2>
        </Link>
      </div>

     <div
             style={{
               display: "flex",
               flexWrap: "wrap",
               justifyContent: "space-around",
               gap: "10px",
             }}
           >
             {meetingProducts.map((p, i) => (
               <ProductCard key={i} product={p} />
             ))}
           </div>
    </>
  );
}
