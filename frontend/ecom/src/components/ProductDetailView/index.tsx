'use client';
import Image from "next/image";
import { useState } from "react";
import { FaRegStar } from "react-icons/fa";
import Accordion from "../Accordion";
import { useCartStore } from "@/stores/useCartStores";
import QtySelector from "../QtySelector";
import { toast } from "react-toastify";

const fallbackImage = "/no_image.png";

const ProductDetailView = ({ product }) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const increaseItem = useCartStore((state) => state.increaseItem);
  const decreaseItem = useCartStore((state) => state.decreaseItem);


  const images = Array.isArray(product?.images) && product.images.length > 0 
    ? product.images 
    : [fallbackImage];

  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [productQty, setProductQty] = useState(1);

  const handleAddToCart = () => {
    console.log(`PRODUCT DATA : ${JSON.stringify(product)}`);
    addToCart(product, { quantity: productQty });
    toast.success("Product Added to bag");
  };

  return (
    <main>
      <div className="grid grid-cols-12 gap-6" key={product?.id}>
        <div className="col-span-12 md:col-span-6 xl:col-span-6">
          <Image
            src={selectedImage || fallbackImage}
            height={500}
            width={500}
            alt={product?.name || "Product Image"}
            className="rounded-md object-cover w-full h-[400px] sm:h-[400] md:h-[400] lg:h-[500]"
          />

          {/* Thumbnails */}
          <div className="flex justify-center gap-3 mt-5">
            {images.map((image, key) => (
              <Image
                src={image || fallbackImage}
                key={key}
                alt={`Thumbnail-${key + 1}`}
                width={80}
                height={80}
                className="rounded-md border border-black cursor-pointer w-[50px] h-[50px] sm:w-[45px] sm:h-[45px] md:w-[50px] md:h-[50px] lg:w-[65px] lg:h-[65px] xl:w-[80px] xl:h-[75px] object-cover"
                onClick={() => setSelectedImage(image || fallbackImage)}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="col-span-12 md:col-span-6 xl:col-span-6">
          <h2 className="text-xl font-bold">{product?.name || "Unnamed Product"}</h2>
          <p className="text-gray-600 mt-1 flex items-center text-lg gap-2">
            <FaRegStar size={25} className="text-yellow-500" />{" "}
            {product?.rating ?? "N/A"}
          </p>

          <p className="text-md mt-5">{product?.shortDescription || "No description available."}</p>
          <p className="font-bold text-2xl mt-5">
            ${product?.price ?? "0.00"}
          </p>

          <QtySelector
            qtyMinus={decreaseItem}
            qtyPlus={increaseItem}
            qty={productQty}
            setQty={setProductQty}
            product={product}
            actionFrom="pdp"
          />

          <button
            className="text-white w-full mt-5 font-bold p-3 rounded-md bg-teal-900 hover:bg-teal-800 transition cursor-pointer"
            onClick={handleAddToCart}
          >
            Add To Cart
          </button>

          {/* Accordion Sections */}
          <div className="col-span-12 md:col-span-8 mt-5">
            <Accordion title="Long Description" content={product?.longDescription || "No details available."} />
            <Accordion title="How to Use" content={product?.howToUse || "No instructions available."} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetailView;
