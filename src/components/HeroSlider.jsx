import React, { useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { motion } from "framer-motion";

import { ChevronLeft, ChevronRight } from "lucide-react";

import p2 from "../assets/p1.jpg";
import p1 from "../assets/p2.jpg";
import p3 from "../assets/p3.jpg";

const images = [p1, p2, p3];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    slideChanged(s) {
      setCurrentSlide(s.track.details.rel);
    },
  });

  return (
    <div className="bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen flex items-center justify-center">
    <div className="relative z-0 w-[90%] md:w-[65%] mx-auto h-[60vh] rounded-2xl overflow-hidden shadow-xl select-none">

      {/* Slider */}
      <div ref={sliderRef} className="keen-slider">
        {images.map((src, i) => (
          <motion.div
            key={i}
            className="keen-slider__slide"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <img
              src={src}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={() => slider.current?.prev()}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 backdrop-blur-md p-2 rounded-full text-white transition z-20"
      >
        <ChevronLeft size={28} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={() => slider.current?.next()}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 backdrop-blur-md p-2 rounded-full text-white transition z-20"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 w-full flex justify-center gap-2 z-20">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => slider.current?.moveToIdx(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              currentSlide === i
                ? "bg-red-600 scale-125 shadow"
                : "bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
    </div>
  );
}
