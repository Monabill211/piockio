"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import ProCard from "./proudectcard";

export default function ProductSlider({ products }) {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <Swiper
        modules={[Pagination, Navigation]}
        spaceBetween={30}
        slidesPerView={2}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        className="rounded-2xl shadow-lg"
      >
        {products.map((item) => (
          <SwiperSlide key={item.id}>
            <ProCard title={item.title} price={item.price} image={item.image} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}


//////
< span className="hidden md:inline">
      <div className="relative">

        {/* زرار فتح المنيو */}
        <button
          onClick={() => setOpen(!open)}
          className="hover:text-black flex items-center gap-2 text-2xl font-bold cursor-pointer"
        >
                        <LanguageIcon className="cursor-pointer hover:text-red-500 font-bold fonr-3x1" />

        </button>

        {/* الـ Overlay — يقفل لما تدوس برا */}
        {open && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          ></div>
        )}

        {/* المنيو */}
        <div
          className={`
            fixed left-[5%] top-[80px] w-[90%] h-[40vh]
            bg-white shadow-lg rounded-lg p-6 z-50
            transition-all duration-500
            ${open ? "opacity-100 visible" : "opacity-0 invisible"}
          `}
        >
          <div>العربية</div>
          <div>English</div>
          
        </div>
      </div>
    </span>
