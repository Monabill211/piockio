"use client";
import { useParams } from "next/navigation";

import { useState, useEffect } from "react";
import Image from "next/image";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { Fancybox } from "@fancyapps/ui";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../../header";
import Footer from "../../footer";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import deskManager from "@/app/data/products/prodects-deskManger.json";
import desks from "@/app/data/products/products-desk.json";
import chair from "@/app/data/products/products-Chairs.json";

import work from "@/app/data/products/prodects-work.json";
import meeting from "@/app/data/products/prodects-meeting.json";

export default function ProductPage() {
  const allProducts = [
  ...deskManager,
  ...desks,
  ...chair,
  ...work,
  ...meeting,
];
    const { id } = useParams();

const product = allProducts.find((p) => p.id === id);


if (!product) {
  return <p className="text-center mt-10">المنتج غير موجود</p>;
}
const hasSize = Array.isArray(product.size) && product.size.length > 0;

  // 2️⃣ States
  const [selectedSize, setSelectedSize] = useState(null);

useEffect(() => {
  if (product?.size?.length) {
    setSelectedSize(product.size[0]);
  } else {
    setSelectedSize(null); // كرسي أو منتج ملوش سايز
  }
}, [product]);

  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedImg, setSelectedImg] = useState(product.colors[0].image);
  const [quantity, setQuantity] = useState(1);
  const [open, setOpen] = useState(false);

  // 3️⃣ Destructuring
  const {
    title,
    material,
    codeProdect,
    "3ard": width,
    artfa3,
    manufacturing,
    desc,
  } = product;

  const price = selectedSize
  ? Number(selectedSize.price)
  : Number(product.price); // سعر الكرسي

  // 5️⃣ حساب مدة التسليم
  const today = new Date();
  const { is_custom, minDays, maxDays } = manufacturing;

  const startDate = new Date(today);
  const endDate = new Date(today);

  if (is_custom) {
    startDate.setDate(today.getDate() + minDays);
    endDate.setDate(today.getDate() + maxDays);
  } else {
    startDate.setDate(today.getDate() + minDays);
    endDate.setDate(today.getDate() + maxDays);
  }

  const startFormatted = startDate.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
  });

  const endFormatted = endDate.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
  });

  return (
    <>
      <Header />

      <div className="max-w-4xl mx-auto py-4 px-3 md:py-10 md:px-5 grid md:grid-cols-2 gap-6 md:gap-10 mt-4 md:mt-10">

        {/* الصورة */}
        <div className="flex flex-col items-center relative">
          <AnimatePresence mode="wait">
            <motion.a
              key={selectedImg}
              data-fancybox="gallery"
              href={selectedImg}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="block w-full"
            >
              <Image
                src={selectedImg}
alt={`${selectedColor.name}${hasSize ? ` ${selectedSize?.size}` : ""}`}
                width={600}
                height={600}
                className="rounded-2xl shadow-lg cursor-pointer"
              />
            </motion.a>
          </AnimatePresence>
        </div>

        {/* التفاصيل */}
        <div className="space-y-6">

          <div>
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="text-gray-500">
{desc} - {selectedColor.name}
{selectedSize?.size && ` - ${selectedSize.size}`}
            </p>

            <p className="text-3xl font-semibold mt-2">
              {price} جنيه
            </p>
          </div>

          {/* مدة التسليم */}
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 bg-gray-100 p-3 rounded-lg w-full"
          >
            <LocalShippingIcon style={{ color: "#d32f2f" }} />
            <p>التسليم من {startFormatted} إلى {endFormatted}</p>
          </button>

          {open && (
        <div
          className="mt-3 bg-white p-4 rounded-lg shadow animate-[slideDown_0.3s_ease-out]"
        >
          <h3 className="text-lg font-bold mb-2 text-red-600 ">
تفاصيل مدة التسليم : يبدأ الوقت من تاريخ إكمال التعاقد 
                </h3>

                <ul className="space-y-2 text-gray-700 leading-relaxed">
            <li> يومين: تجهيز الديزاين</li>
            <li> 5 أيام: تجهيز الخامة المستخدمة</li>
            <li> 10 أيام: التصنيع</li>
            <li> 5 أيام: الدهان</li>
            <li> يومين: تجهيز مع شركة الشحن</li>
                </ul>

          <p className="mt-3 text-gray-900 font-semibold">
          الوقت بيكون مناسب معك حسب ظروفك   .
          </p>
            </div>
          )}

      {/* Animation */}
      <style>{`
        @keyframes slideDown {
          0% { opacity: 0; transform: translateY(-5px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
          </div>
           {/* اختيار الصور */}
<div className="flex gap-3">
    {product.images.map((img) => (
      <motion.button
        key={img}
        onClick={() => setSelectedImg(img)}
        className={`
          w-14 h-14
          rounded-lg
          border-2
          overflow-hidden
          transition-all duration-200
          ${
            selectedImg === img
              ? "border-black scale-110 shadow-md"
              : "border-gray-300 hover:scale-105"
          }
        `}
        whileTap={{ scale: 0.9 }}
      >
        <img
          src={img}
          alt="product"
          className="w-full h-full object-cover"
        />
      </motion.button>
    ))}
  </div>

          {/* اختيار اللون */}
          <div>
            <p className="font-medium mb-2">Choose color:</p>
            <div className="flex gap-3">
              {product.colors.map((c) => (
                <motion.button
                  key={c.name}
                  onClick={() => {
                    setSelectedColor(c);
                    setSelectedImg(c.image);
                  }}
                  className={`w-10 h-10 rounded-full border-2 ${
                    selectedColor.name === c.name
                      ? "border-black scale-110"
                      : "border-gray-300"
                  }`}
                  style={{ backgroundColor: c.color }}
                />
              ))}
            </div>
          </div>

          {/* اختيار المقاس */}
        {hasSize && (
  <div>
    <p className="font-medium mb-2">Choose size:</p>
    <div className="flex gap-3">
      {product.size.map((s) => (
        <motion.button
          key={s.size}
          onClick={() => setSelectedSize(s)}
          className={`w-10 h-10 rounded-full border-2 ${
            selectedSize?.size === s.size
              ? "border-black bg-gray-200"
              : "border-gray-300"
          }`}
        >
          {s.size}
        </motion.button>
      ))}
    </div>
  </div>
)}




     {/* كونتر العدد */}
       <p className="font-medium mb-2">check out:</p>
{/* <div style={{display:"flex" , flexWrap:"wrap", justifyContent:"space-around"}}>  */}
<div className=" items-center gap-4 flex flex-wrap justify-around ">
  <div className="flex items-center bg-gray-100 rounded-xl shadow-sm  w-36 h-10 flex justify-evenly" >

    <button
      onClick={() => setQuantity(q => (q > 1 ? q - 1 : 1))}
      className="px-4 py-2 text-lg font-bold text-black  rounded-l-xl transition"
    >
      - 
    </button>

    <span className="px-4 py-2 text-lg font-semibold min-w-10 text-center text-black ">
      {quantity}
    </span>

    <button
      onClick={() => setQuantity(q => q + 1)}
      className="px-4 py-2 text-lg font-bold text-black rounded-r-xl transition"
    >
      +
    </button>

            </div>

  {/* زرار الإضافة */}
  
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="bg-red-500 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg w-36 h-10"   style={{margin:"30px"}}
  >
              Add to cart
            </motion.button>
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="bg-green-500 hover:bg-green-800 text-white px-8 py-3 rounded-xl font-semibold shadow-lg md:w-36 h-10 w-1/2 " 
    style={{margin:"30px"}}
  >
 send
            </motion.button>
          </div>
{/* </div> */}
        {/* الوصف */}
          <div className="pt-6 border-t grid md:grid-cols-2 gap-6 text-gray-700">

  {/* جدول التفاصيل */}
          <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
  <h3 className="font-bold text-lg mb-3 text-red-600 text-center">
    تفاصيل المنتج
  </h3>

  <table className="w-full text-sm">
    <tbody className="divide-y">

      <tr className="text-center">
        <td className="font-semibold py-2">الطول</td>
<td>{selectedSize?.size ? `${selectedSize.size} سم` : "-"}</td>

      </tr>

      <tr className="text-center">
        <td className="font-semibold py-2">العرض</td>
        <td>{width} سم</td>
      </tr>

      <tr className="text-center">
        <td className="font-semibold py-2">الارتفاع</td>
        <td>{artfa3} سم</td>
      </tr>

      <tr className="text-center">
        <td className="font-semibold py-2">نوع الخامة</td>
        <td>{material}</td>
      </tr>

      <tr className="text-center">
        <td className="font-semibold py-2">اللون</td>
        <td>{selectedColor.name}</td>
      </tr>

    </tbody>
  </table>
        </div>
      

  {/* جدول معلومات الكود */}
         <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
  <h3 className="font-bold text-lg mb-3 text-red-600 text-center">
    معلومات إضافية
  </h3>

  <table className="w-full text-sm">
    <tbody className="divide-y">

      <tr className="text-center">
        <td className="font-semibold py-2">كود المنتج</td>
        {codeProdect}
{`${codeProdect}${selectedSize?.size ? `-${selectedSize.size}` : ""}-${selectedColor.name}`}

      </tr>

      <tr className="text-center">
        <td className="font-semibold py-2">التصنيف</td>
        <td>{title}</td>
      </tr>

      <tr className="text-center">
        <td className="font-semibold py-2">الضمان</td>
        <td>سنة كاملة</td>
      </tr>

      <tr className="text-center">
        <td className="font-semibold py-2">بلد الصنع</td>
        <td>مصر</td>
      </tr>

    </tbody>
  </table>
</div>

          </div>

      </div>
    
    <Footer/>
    </>
   
  );
}
