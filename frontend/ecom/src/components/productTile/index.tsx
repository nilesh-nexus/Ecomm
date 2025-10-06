'use client'
import Slider from "react-slick";
import Image from "next/image";
import Link from "next/link";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import productTileSetting from "./productTileSetting";
import { useEffect, useState } from "react";
import axios from "axios";

const ProductTile = ({ title }) => {
  const [recommendation, setRecommendation] = useState(null);

  useEffect(() => {
    const getCarousel = async () => {
      try {
        const result = await axios.get(`http://localhost:5000/getCarousel/${title}`);
        console.log("API result:", result.data);
        setRecommendation(result.data[0]);
      } catch (error) {
        console.error("Error fetching carousel:", error);
      }
    };
    getCarousel();
  }, [title]);

  if (!recommendation) {
    return (
        <div className="flex justify-center items-center h-40">
            <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
            <span className="ml-2 text-gray-500">Loading carousel...</span>
        </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-center mt-10">
        <h2 className="text-lg sm:text-4xl font-bold sm:py-2">
          {recommendation.carousel_name}
        </h2>
      </div>
      <div className="mb-10">
        <Slider {...productTileSetting}>
          {recommendation.products?.map((item, index) => (
            <div key={index} className="px-2 mb-5">
              <div className="bg-gray-200 shadow-lg rounded-md flex flex-col items-center">
                <div>
                  <Image
                    src={item.image_url}
                    alt={item.name}
                    width={400}
                    height={400}
                    className="rounded-lg w-full"
                  />
                </div>

                <div className="flex items-center flex-col mb-5">
                  <h2 className="text-lg font-bold">{item.name}</h2>
                  <p className="text-lg font-bold items-center">₹ {item.price}</p>
                  <Link href={`/product-detail/${item.id}`}>
                    <button className="mt-3 text-sm bg-teal-900 text-white px-4 py-1.5 rounded hover:bg-gray-800 transition">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default ProductTile;
