"use client";
import ProductDetailView from "@/components/ProductDetailView";
import ProductTile from "@/components/productTile";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import axios from "axios";

const ProductDetail = () => {
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const id = params?.productId as string;

  useEffect(() => {
    if (!id) return; // wait for productId from URL

    const fetchProductById = async () => {
      try {
        const result = await axios.get(`http://localhost:5000/product/${id}`);
        console.log("PRODUCT RESULT DATA IS:", result.data.result);
        if (result.data.success) {
          setProduct(result.data.result);
        }
      } catch (error) {
        console.error("ERROR IN FETCH PRODUCT BY ID:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductById();
  }, [id]);

  console.log("PRODUCT NAME IS:", product?.name);

  return (
    <div className="px-5 py-6 sm:px-6 lg:px-10 xl:px-20">
      {loading ? (
        <p className="text-gray-600">Loading product...</p>
      ) : product ? (
        <>
          <ProductDetailView product={product} />
          <ProductTile title="you-may-also-like" />
        </>
      ) : (
        <p className="text-red-600">Product not found.</p>
      )}
    </div>
  );
};

export default ProductDetail;
