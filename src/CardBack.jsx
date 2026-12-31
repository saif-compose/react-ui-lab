
import {Droplets,Sun,Thermometer} from "lucide-react";


const CardBack = ({Flip,className}) => {

    const productInfo = {
    description: "A stunning tropical foliage plant known for its large, glossy green leaves with naturally split edges. Its lush appearance adds a refreshing, modern touch to any indoor space, making it a perfect choice for plant lovers.",

    water: "Once a week, or when the top 2 inches of soil feel dry.",

    sun: "Bright, indirect sunlight. Avoid harsh direct sunlight.",

    temp: "18°C U+002d 30°C. Prefers warm, humid environments."
    }

    return (

        <>
        <div className={`${className} overflow-hidden shadow-2xl rounded-4xl `}>
                <div className="w-full h-full rounded-4xl p-2 flex flex-col items-center justify-around border-[#F2EFE6] border-2 ">
                    <div className=" absolute z-[-2] bg-[url('https://th.bing.com/th/id/OIP.CgvT5D2VjqgH6pUCrg5ulQHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3')] bg-cover blur-xl  w-[clamp(20rem,35rem,35rem)] h-[clamp(35rem,45rem,45rem)] rounded-4xl overflow-hidden ">

                    </div>
                    
                    <div className= " w-full h-[40%] flex justify-center items-center rounded-3xl  ">
                        
                        <div className="flex flex-col justify-center items-center p-4 font-[Inter] font-semibold  text-[clamp(18px,20px,22px)]">
                            <h1 className=" text-[#245C38] font-[Anton] font-bold text-4xl     [-webkit-text-stroke:0.1px_#000000]  ">Care Guide</h1>
                            {productInfo.description}
                        </div>
                    </div>

                    <div className=" w-full h-[40%] flex flex-col justify-around items-center rounded-3xl p-4   bg-[#F2EFE6] ">

                        <div className="w-[90%] h-[30%] flex flex-col justify-center items-center bg-[#D7DCCF] rounded-xl font-semibold text-[#69716C] text-[clamp(14px,16px,18px)]">
                            
                                <span className="w-8 h-8 flex justify-center items-center rounded-full bg-[#D7E8D5] text-[#245C38]">
                                    <Sun
                                            size={20}
                                            strokeWidth={1.8}
                                    />
                                </span>
                                <p className="text-[#245C38]">Sun-Light</p>
                                {productInfo.sun}
                            
                        </div>

                        <div className="w-[90%] h-[30%] flex flex-col justify-center items-center bg-[#D7DCCF] rounded-xl font-semibold text-[#69716C] text-[clamp(14px,16px,18px)]">
                            
                                <span className="w-8 h-8 flex justify-center items-center rounded-full bg-[#D7E8D5] text-[#245C38]">
                                    <Droplets
                                            size={20}
                                            strokeWidth={1.8}
                                    />
                                </span>
                                <p className="text-[#245C38]">Water</p>
                                {productInfo.water}
                            
                        </div>
                        
                        <div className="w-[90%] h-[30%] flex flex-col justify-center items-center bg-[#D7DCCF] rounded-xl font-semibold text-[#69716C] text-[clamp(14px,16px,18px)]">

                                <span className="w-8 h-8 flex justify-center items-center rounded-full bg-[#D7E8D5] text-[#245C38]">
                                    <Thermometer
                                            size={20}
                                            strokeWidth={1.8}
                                    />
                                </span>
                                <p className="text-[#245C38]">Temp</p>
                                {productInfo.temp}
                            
                        </div>
                    </div>
                    
                    <button onClick={Flip}
                    className="w-[80%] h-[10%] p-2 rounded-xl flex justify-center items-center gap-2 font-[Inter] text-lg font-bold bg-[#173D2E] text-[#FFFFFF] hover:bg-[#245C38]  transition-all duration-300 ease-out">
                        View Page
                    </button>
                </div>
        </div>

        </>
    )
    
}

export default CardBack
