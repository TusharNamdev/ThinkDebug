import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const images = [
  "/banner-1.jpg",
  "/banner-2.jpg",
];

export default function Slider() {
  const [i, setI] = useState(0);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setI((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Go to previous slide
  const prevSlide = () => {
    setI((i - 1 + images.length) % images.length);
  };

  // Next slide
  const nextSlide = () => {
    setI((i + 1) % images.length);
  };

  return (
    <>
      <div className="w-full h-64 md:h-96 overflow-hidden relative select-none">

        {/* IMAGE */}
        <img
          src={images[i]}
          className="w-full h-full object-cover transition-all duration-500"
        />

        {/* LEFT ARROW */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-3 rounded-full shadow"
        >
          <FaChevronLeft className="text-xl text-gray-700" />
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-3 rounded-full shadow"
        >
          <FaChevronRight className="text-xl text-gray-700" />
        </button>



      </div>
      {/* DOTS (BOTTOM CENTER) */}
      <div className="w-full flex justify-center gap-2 mt-3">
        {images.map((_, index) => (
          <div
            key={index}
            onClick={() => setI(index)}
            className={`h-2.5 w-2.5 rounded-full cursor-pointer transition-all 
        ${i === index ? "bg-orange-500 scale-110" : "bg-gray-300"}`}
          ></div>
        ))}
      </div>
    </>
  );
}
