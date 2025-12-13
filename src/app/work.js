"use client";
import work from "./data/products/prodects-work.json";

import { useEffect, useState } from "react";
import ProductCard from "./proudectcard";
import Link from "next/link";
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';

export default function Workstations() {
const workProducts = work.slice(0, 5);


  return (
    <>
      <div>
        <img 
          src="\Gemini_Generated_Image_ex6jorex6jorex6j.png"
          className="m-8 rounded-2xl"
          style={{ margin:"30px auto", width:"95%" }}
        />
      </div>

      <div style={{ display:"flex", justifyContent:"space-between", marginTop:"40px" }}>
        <Link href="/workstations">
          <h4 className="text-3xl text-red-600 cursor-pointer hover:translate-x-2 transition">
            المزيد <KeyboardDoubleArrowRightIcon />
          </h4>
        </Link>

        <Link href="/workstations">
          <h2 className="text-4xl text-red-600 cursor-pointer">خلية عمل</h2>
        </Link>
      </div>

      <div style={{
        display:"flex",
        flexWrap:"wrap",
        justifyContent:"space-around",
        gap:"10px",
        marginTop:"40px"
      }}>
       {workProducts.map((p, i) => (
                     <ProductCard key={i} product={p} />
                   ))}
      </div>
    </>
  );
}
