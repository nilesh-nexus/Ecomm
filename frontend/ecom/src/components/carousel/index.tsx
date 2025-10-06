"use client";

import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import carouselItems from "./data";
import carouselSettings from "./carouselSettings";

const Carousel = () => {
  return (
    <div className="w-full mb-8 py-1 relative">
      <Slider {...carouselSettings}>
        {carouselItems.map((item, index) => (
          <div key={index}>
            <div className="relative w-full h-[150px] sm:h-[300px] md:h-[400px] 2xl:h-[600px]">
              <Image
                src={item.imageUrl}
                alt={item.alt}
                fill
                placeholder="blur"
              />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Carousel;
