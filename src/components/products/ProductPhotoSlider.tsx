"use client";

import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type ProductPhotoSliderProps = {
  images: string[];
  title: string;
};

export function ProductPhotoSlider({images,title}: ProductPhotoSliderProps) {
  
  const [index, setIndex] = useState(0);

  function bringPreviousimage() {
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }

  function bringNextImage() {
    setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }


  return (
    <div className="space-y-4">

      {/* 🖼️ Main Image */}
      <div className="relative aspect-square overflow-hidden rounded-lg border bg-gray-50 flex items-center justify-center">

        <img
          src={images[index]}
          alt={title}
          className="w-full h-full object-contain transition-all duration-300"
        />

        {/* ⬅️ Prev */}
        <button
          onClick={bringPreviousimage}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur p-2 rounded-full shadow hover:cursor-pointer"
        >
          <ChevronLeft />
        </button>

        {/* ➡️ Next */}
        <button
          onClick={bringNextImage}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur p-2 rounded-full shadow hover:cursor-pointer"
        >
          <ChevronRight />
        </button>
      </div>

      {/* 🧩 Thumbnails */}
      <div className="flex gap-2 overflow-x-auto">

        {
        images.map((img, index) => (
          <button
            key={index}
            onClick={() => setIndex(index)}
            className={cn("relative w-20 h-20 shrink-0 rounded-md overflow-hidden border-2 transition", index === index ? "border-black" : "border-gray-200")}
          >
            <Image
              src={img}
              alt={`${title} ${index + 1}`}
              width={100}
              height={100}
              className="w-full h-full object-cover hover:scale-105 transition"
            />
          </button>
        ))
        }

      </div>
    </div>
  );
}
