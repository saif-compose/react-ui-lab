
import { useState } from "react";
import CardFront from "./CardFront";
import CardBack from "./CardBack";

const Card = () => {

    const [flipped, setFlipped]= useState(false);

    const flip= () => setFlipped((prev) => !prev);
    return (

       <div className='w-[30dvw] h-[80dvh] perspective-distant'>
            <div className={` relative w-full h-full transition-transform duration-700 transform-3d
                ${ flipped ? 'rotate-y-180':''}
                `}>

            
                <CardFront Flip={flip} className={` absolute inset-0 
                    backface-hidden`} 
                    >
                    
                </CardFront>
                <CardBack Flip={flip}  className={` absolute inset-0 
                    backface-hidden rotate-y-180`} 
                    >

                </CardBack>
            </div>
        </div>
    );
};

export default Card;
