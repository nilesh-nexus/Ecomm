"use client";

import { GrLinkNext } from "react-icons/gr";

const NextArrow = ({ onClick }) => (
  <div
    className="absolute right-6 sm:right-8 top-1/2 2xl:top-1/2 sm:top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white p-2 rounded-full cursor-pointer hover:bg-black"
    onClick={onClick}
  >
    <GrLinkNext />
  </div>
);

export default NextArrow;
