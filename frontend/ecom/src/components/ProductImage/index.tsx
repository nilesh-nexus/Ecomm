import { useState } from "react";
import Image from "next/image";

export default function ProductImage({ src, alt }) {
  const [imgSrc, setImgSrc] = useState(src);

  const handleError = () => {
    if (imgSrc !== "/no_image.png") {
      setImgSrc("/no_image.png");
    }
  };

  return (
    <Image
      src={imgSrc || "/no_image.png"}
      alt={alt || "No image available"}
      width={300}
      height={300}
      className="rounded-lg w-full xl:h-[350] md:h-[350] sm:h-[300]"
      onError={handleError}
    />
  );
}
