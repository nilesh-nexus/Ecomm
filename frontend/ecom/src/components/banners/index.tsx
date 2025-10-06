'use client';
import Image from "next/image"
import Tanvika from '@public/banner/tanvika.jpg'
const Banner = () =>{
    return(
        <div className="">
            <div className="px-1 mb-2">
                <Image 
                    src={Tanvika}
                    alt="Test"
                    className="w-full xl:w-[1900]"
                />
            </div>
        </div>
    )
}

export default Banner