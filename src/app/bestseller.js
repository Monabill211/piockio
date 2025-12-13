import ProductCard from "./proudectcard";

import deskManager from "./data/products/prodects-deskManger.json";
import meeting from "./data/products/prodects-meeting.json";
import work from "./data/products/prodects-work.json";
import chairs from "./data/products/products-Chairs.json";
import desk from "./data/products/products-desk.json";

export default function Bast() {
  const bestProducts = [
    deskManager[0],
    meeting[0],
    work[0],
    chairs[0],
    desk[0],
  ].filter(Boolean);

  return (
    <>
      <div
        className="flex flex-col items-center text-center my-10"
        style={{ paddingTop: "110px", marginBottom: "50px" }}
      >
        <h2 className="text-2xl font-bold mb-4 text-4xl mb-2.5">
          Pic<span className="text-red-600">k</span>io الاكثر مبيعا من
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
            className="h-[2px] bg-red-500/40 w-1/4"
            style={{ marginLeft: "8px" }}
          ></div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-around",
          gap: "10px",
        }}
      >
        {bestProducts.map((p, i) => (
          <ProductCard key={i} product={p} />
        ))}
      </div>
    </>
  );
}
