"use client";
import { useEffect, useState } from "react";
import ProductCard from "../proudectcard";
import Header from "../header";
import Footer from "../footer";

export default function LovePage() {
  const [love, setlove] = useState([]);

   useEffect(() => {
    const savedlove = JSON.parse(localStorage.getItem("love")) || [];
    setlove(savedlove);
  }, []);


   return (
    
      <>  <Header/>
  
          <div>
      <div 
          className="flex flex-col items-center text-center my-10"
          style={{ paddingTop: "50px",marginBottom:"50px" }}
        >
          <h2 className="text-2xl font-bold mb-4 text-4xl mb-2.5">
  المفضل
          </h2>
  
          <div
            className="flex items-center w-full justify-center"
            style={{ paddingTop: "10px" }}
          >
            <div
              className="h-[2px] bg-red-500/40 w-1/4"
              style={{ marginRight: "8px" }}
            ></div>
  
            <div className="w-2.5 h-2.5 bg-red-600 rotate-45 mx-[3px] rounded-sm shadow-md"></div>
  
            <div
              className="h-[2px] bg-red-500/40 w-1/4  "
              style={{ marginLeft: "8px" }}
            ></div>
          </div>
        </div>  
  <div className="flex flex-wrap justify-evenly">
  
  
        {love.length === 0 ? (
          <p>المفضل  فارغ</p>
        ) : (
          love.map((item) => (
          
            <ProductCard
              key={item.id}
              id={item.id}
              img={item.img}
              title={item.title}
              desc={item.desc}
              price={item.price}
            />
         
      
   
  
          ))
        )}</div>
      </div> 

  <Footer  style={{position:"absolute",bottom:"0"}} />
         </>
    );
  }
  
