import {useState} from "react";
import { Heart, ShoppingCart,Ruler } from "lucide-react";


const CardFront  = ({Flip, className }) => {
    
    const [isWishlisted, setIsWishlisted] = useState(false);

    const products={
        name : "Monsterra Delicious",
        pricing:{
            currentPrice: 499,
            originalPrice: 555,
        },
        plantSize : "Medium. 20 Inch height ",
        delivery : "Free",
        category : "Indoor/Outdoor",
        ratings : 123,
    }

    

    function Discount()  {
        let org = products.pricing.originalPrice;
        let curr = products.pricing.currentPrice;

        return ((org-curr)/org)*100;
    }

    const discountValue = Math.trunc(Discount());

    
    

    return (

        
        <>

        
        <div className={`${className} overflow-hidden shadow-2xl rounded-4xl`}>
            <div className="w-full h-full rounded-4xl p-2 flex flex-col border-[#F2EFE6] border-2 ">

                        <div className=" relative w-full h-[65%] rounded-3xl overflow-hidden">
                            <div className=" absolute top-4 inset-x-4 z-20 flex justify-between items-center">
                                <span>
                                    <button className=" bg-[#D7E8D5] text-[#245C38] text-md font-semibold font-[Inter] px-2 rounded-full"> 
                                        {discountValue}% OFF
                                    </button>
                                </span>
                                <span>
                                    <button onClick={() => setIsWishlisted(!isWishlisted)}
                                        className="bg-[#FFFFFF] p-2 rounded-full hover:bg-[#F2EFE6] transition-colors">
                                        <Heart
                                        size={20}
                                        strokeWidth={1.8}
                                        className={`transition-colors duration-200 ${
                                            isWishlisted
                                            ? "text-[#C45B5B] fill-[#C45B5B]"
                                            : "text-[#1F2822]"
                                        }`}
                                        />
                                    </button>
                                </span>
                            </div>

                            <img src="https://th.bing.com/th/id/OIP.CgvT5D2VjqgH6pUCrg5ulQHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Plant" 
                            className=" w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500 ease-out " />
                        </div>

                        <div className=" w-full h-[35%] bg-[#F2EFE6] rounded-3xl p-4 flex flex-col justify-between">

                            <div>
                                <div className="flex justify-between items-start gap-2 font-[Anton] text-3xl text-[#1F2822] ">
                                    <span>{products.name}</span>
                                    <span>${products.pricing.currentPrice}</span>
                                </div>
                                
                                <div className="flex justify-between font-[Inter] font-bold text-[#69716C]">
                                    <span>{products.category}</span>
                                    <span className=" line-through decoration-2  text-red-600 ">  ${products.pricing.originalPrice}</span>
                                </div>

                                <p className=" font-[Inter] text-[#69716C] text-sm flex gap-2 items-center">
                                        {products.plantSize}
                                        <Ruler
                                        className="w-4"/>
                                    
                                </p>

                                <p className=" font-[Inter]  text-[#69716C] text-sm"> 
                                    Shipping {products.delivery}
                                </p>

                            </div>

                            <hr className="w-full h-0.5 bg-[#69716C] border-0 " />

                            <div className="flex justify-between">
                                <button 
                                className=" w-[60%] h-full p-2 rounded-xl flex justify-center items-center gap-2 font-[Inter] text-lg font-bold bg-[#173D2E] text-[#FFFFFF] hover:bg-[#245C38]  transition-all duration-300 ease-out"> 
                                    Add To Cart
                                    { <ShoppingCart size={20} strokeWidth={1.8}/> }
                                </button>
                                <button onClick={Flip}
                                className=" w-[35%] h-full p-2 rounded-xl font-[Inter] text-lg font-bold bg-[#D7DCCF] text-[#1F2822] hover:bg-[#C5CEBD] transition-all duration-300 ease-in-out "> 
                                    View Details
                                </button>
                            </div>

                        </div>


            </div>

        </div>

        </>

        
    )
}

export default CardFront
