"use client";
import chairs from "./data/products/products-Chairs.json";

import { useEffect, useState } from "react";
import ProductCard from "./proudectcard";
import Link from "next/link";
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';

export default function Chairs() {
  const chersProducts = chairs.slice(0, 5);


  // const [chairs, setChairs] = useState([]);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     const res = await fetch("/data/products.json");
  //     const data = await res.json();

  //     const filtered = data.filter(item => item.id.startsWith("chair"));
  //     setChairs(filtered.slice(0, 6));
  //   };

  //   fetchData();
  // }, []);

  return (
    <>
      <div>
        <img 
          src="\Gemini_Generated_Image_ex6jorex6jorex6j.png"
          className="m-8 rounded-2xl"
          style={{ margin:"30px auto", width:"95%" }}
        />
      </div>

      <div style={{ display:"flex", justifyContent:"space-between", margin:"40px" }}>
        <Link href="/chairs">
          <h4 className="text-3xl text-red-600 cursor-pointer hover:translate-x-2 transition">
            المزيد <KeyboardDoubleArrowRightIcon />
          </h4>
        </Link>

        <Link href="/chairs">
          <h2 className="text-4xl text-red-600 cursor-pointer">كراسي</h2>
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
                  {chersProducts.map((p, i) => (
                    <ProductCard key={i} product={p} />
                  ))}
                </div>
    </>
  );
}
