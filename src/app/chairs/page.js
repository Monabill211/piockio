import Footer from "../footer";
import Header from "../header";
import ProductCard from "../proudectcard";
import chairs from "../data/products/products-Chairs.json";


export default function ChersS(){
  const chersmangerProducts = chairs.slice(0, 7);
  const chersmangerProductss = chairs.slice(3, 7);

    return(
        <>
        <Header/>
           <div 
        className="flex flex-col items-center text-center my-10"
        style={{ paddingTop: "50px",marginBottom:"50px" }}
      >
        <h2 className="text-2xl font-bold mb-4 text-4xl mb-2.5">
          Pic<span className="text-red-600">k</span>io   كراسي المديرين من 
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
        
                        <div div className=" flex flex-wrap gap-5 justify-evenly  " style={{margin:"20px"}}>

  
             {chersmangerProducts.map((p, i) => (
               <ProductCard key={i} product={p} />
             ))}
     
                         </div>
                           <div 
        className="flex flex-col items-center text-center my-10"
        style={{ paddingTop: "50px",marginBottom:"50px" }}
      >
        <h2 className="text-2xl font-bold mb-4 text-4xl mb-2.5">
          Pic<span className="text-red-600">k</span>io   كراسي الموظفين من 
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
                            <div div className=" flex flex-wrap gap-5 justify-evenly  " style={{margin:"20px"}}>
        {chersmangerProductss.map((p, i) => (
               <ProductCard key={i} product={p} />
             ))}
                                      </div>
                                                      <Footer/>
                                                     
        </>
    
    )
}