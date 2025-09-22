import { Swiper, SwiperSlide } from "swiper/react";
// import required modules
import { Autoplay, Navigation } from "swiper/modules";

import testimonialImg1 from "../images/testimonial-1.jpg";
import testimonialImg2 from "../images/testimonial-2.jpg";
import testimonialImg3 from "../images/testimonial-3.jpg";
import testimonialImg4 from "../images/testimonial-4.jpg";

const testimonials = [
  {
    id: 1,
    img: testimonialImg1,
    name: "Client Name",
    profession: "Profession",
    text: "Sed ea amet kasd elitr stet, stet rebum et ipsum est duo elitr eirmod clita lorem. Dolor tempor ipsum sanct clita",
  },
  {
    id: 2,
    img: testimonialImg2,
    name: "Client Name",
    profession: "Profession",
    text: "Sed ea amet kasd elitr stet, stet rebum et ipsum est duo elitr eirmod clita lorem. Dolor tempor ipsum sanct clita",
  },
  {
    id: 3,
    img: testimonialImg3,
    name: "Client Name",
    profession: "Profession",
    text: "Sed ea amet kasd elitr stet, stet rebum et ipsum est duo elitr eirmod clita lorem. Dolor tempor ipsum sanct clita",
  },
  {
    id: 4,
    img: testimonialImg4,
    name: "Client Name",
    profession: "Profession",
    text: "Sed ea amet kasd elitr stet, stet rebum et ipsum est duo elitr eirmod clita lorem. Dolor tempor ipsum sanct clita",
  },
];

import React, { useState, useEffect } from "react";

const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  const visibleItems = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
    testimonials[(currentIndex + 2) % testimonials.length],
  ];
  return (
    <section className="h-auto w-full bg-[#fffbf2]">
      <div>
        <div>
          <div className="relative top-140 left-1/2 transform -translate-1/2 p-4 z-20 w-full sm:w-fit">
            <div className="w-0.5 h-24 my-4 mx-auto bg-secoundary"></div>
            <p className="text-center sm:text-4xl md:text-3xl text-secoundary font-regular tracking-widest mb-1">
              TESTIMONIAL
            </p>
            <h2 className="text-center md:text-6xl sm:text-7xl text-5xl font-bold mb-2 text-primary">
              Our Clients Say
            </h2>

            <div className="bg-transparent py-16 text-[#3c2e2e] text-center">
              <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
                {visibleItems.map((item) => (
                  <div key={item.id} className="bg-transparent p-6 ">
                    <div className="flex items-center space-x-4 mb-4">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-14 h-14 rounded-full object-cover"
                      />
                      <div className="text-left">
                        <h3 className="font-semibold text-lg">{item.name}</h3>
                        <p className="italic text-sm">{item.profession}</p>
                      </div>
                    </div>
                    <p className="text-sm text-left">{item.text}</p>
                  </div>
                ))}
              </div>

              {/* Dots */}
              <div className="flex justify-center mt-6 space-x-2">
                {testimonials.map((_, i) => (
                  <span
                    key={i}
                    className={`w-4 h-4 rounded-full transition-all duration-300 ${
                      i === currentIndex ? "bg-[#3c2e2e]" : "bg-[#e0a958]"
                    }`}
                  ></span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
