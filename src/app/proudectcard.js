"use client";
import { useState, useEffect } from "react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useRouter } from "next/navigation";

export default function ProductCard({ product }) {
  if (!product) return null;

  const { id, title, desc, price, images, absolute } = product;

  const [hovered, setHovered] = useState(false);
  const [fav, setFav] = useState(false);
  const router = useRouter();
  const [showToast, setShowToast] = useState(false);


  // تحميل حالة المفضلة من localStorage
  useEffect(() => {
    const savedFav = localStorage.getItem(`fav_${id}`);
    if (savedFav === "true") setFav(true);
  }, [id]);

  const toggleFav = (e) => {
    e.stopPropagation();
    const newFav = !fav;
    setFav(newFav);
    localStorage.setItem(`fav_${id}`, newFav);
     const addToLove = (e) => {
  e.stopPropagation();

  const love = JSON.parse(localStorage.getItem("love")) || [];

  if (!love.includes(product.id)) {
    love.push(product);
    localStorage.setItem("love", JSON.stringify(love));
  }
  console.log(love)
};
  };


 

  const addToCart = (e) => {
  e.stopPropagation();

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (!cart.find((item) => item.id === product.id)) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));

    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  }
};



  return (
    <div
      className="w-[160px] h-fit bg-white rounded-2xl shadow-md overflow-hidden text-center pb-4 hover:-translate-y-1 transition cursor-pointer"
      onClick={() => router.push(`/product/${id}`)}
    >
  

      <div className="relative">
        <img
          src={hovered ? images[1] || images[0] : images[0]}
          alt={title}
          className="w-full h-[200px] object-cover"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        />

        <FavoriteBorderIcon
          onClick={toggleFav}
          className={`absolute top-3 right-3 text-2xl cursor-pointer transition ${
            fav ? "text-red-500" : "text-gray-400"
          }`}
        />

        {absolute && (
          <div className="absolute top-3 left-0 w-10">
            <div className="relative bg-red-600/50 text-white font-bold text-sm px-3 py-1 rounded-r-md backdrop-blur-sm">
              {absolute}
            </div>
          </div>
        )}
      </div>

      <h3 className="text-lg font-bold mt-3">{title}</h3>
      <p className="text-sm text-gray-600 px-3 mb-2 text-end">{desc}</p>

      <span className="text-base font-bold text-gray-800">
        يبدأ من {price} جنيه
      </span>

      <button
        onClick={addToCart}
        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 transition w-full h-7 cursor-pointer font-black "
      >
        Add to Cart
      </button>
    </div>
  );
}
