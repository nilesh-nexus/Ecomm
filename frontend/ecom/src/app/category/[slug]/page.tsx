'use client'

import Link from "next/link";
import { useParams } from "next/navigation";
import useSWR from "swr";
import ProductImage from "@/components/ProductImage";
import { useState, useEffect } from "react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function Product() {
  const { slug } = useParams();
  const [prevData, setPrevData] = useState<any[]>([]);

  const { data, isLoading } = useSWR(
    slug ? `http://localhost:5000/category/${slug}` : null,
    fetcher,
    { revalidateOnFocus: false, keepPreviousData: true }
  );

  useEffect(() => {
    if (data?.result) {
      setPrevData(data.result);
    }
  }, [data]);

  const products = data?.result?.length ? data.result : prevData;

  return (
    <div className="w-full px-4 py-6 sm:px-6 lg:px-10 xl:px-20 relative">
      {isLoading && (
        <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-10">
          <span className="text-gray-700 font-semibold">Loading...</span>
        </div>
      )}
      
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products?.map((item) => (
          <div key={item.id} className="bg-gray-200 shadow-lg">
            <ProductImage src={item.image_url} alt={item.name} />
            <div className="mt-4 text-center">
              <h2 className="text-sm sm:text-xl font-semibold text-gray-800">
                {item.name}
              </h2>
              <p className="text-sm text-gray-500 mt-1">₹ {item.price}</p>
              <Link href={`/product-detail/${item.id}`}>
                <button className="cursor-pointer mt-3 mb-5 text-sm bg-teal-900 text-white px-4 py-1.5 rounded hover:bg-gray-800 transition">
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
