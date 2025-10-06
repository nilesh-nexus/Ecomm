"use client";

import { GrLinkPrevious } from "react-icons/gr";


const PrevArrow = ({ onClick }) => (
  <div
    className="absolute left-6 sm:left-8 top-1/2 2xl:top-1/2 sm:top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white p-2 rounded-full cursor-pointer hover:bg-black"
    onClick={onClick}
  >
    <GrLinkPrevious />
  </div>
);

export default PrevArrow;
