'use client';
import Carousel from "@/components/carousel";
import ProductTile from "@/components/productTile";
import Banner from "@component/banners"


export default function Home() {
  return (
    <div>
      <Carousel />
      <ProductTile title="recent-launch"/>
      <Banner />
      <ProductTile title="best-seller"/>
    </div>
  );
}
