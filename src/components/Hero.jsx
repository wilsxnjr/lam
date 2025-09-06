import React from "react";
import madagascar from "../assets/madagascar.jpg";
import capaTown from "../assets/capetown.jpg";
import joanesburgo from "../assets/joanesburgo.jpg";
import lisboa from "../assets/lisboa.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Form from "./Form";

const Hero = () => {
  const data = [
    { image: madagascar, cityName: "Madagáscar" },
    { image: capaTown, cityName: "Cidade do Cabo" },
    { image: joanesburgo, cityName: "Joanesburgo" },
    { image: lisboa, cityName: "Lisboa" },
  ];
  return (
    <main className="h-[480px] w-full">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        slidesPerView={1}
        className="h-full w-full"
      >
        {data.map((slide, index) => (
          <SwiperSlide key={index} className="h-full w-full">
            <div
              className="h-[400px] md:h-[480px] w-full bg-cover bg-center relative"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${slide.image})`,
              }}
            >
              <div className="max-w-[1280px] m-auto px-4 h-full flex flex-col gap-4 justify-center items-center">
                <h1 className="text-white text-3xl md:text-5xl font-semibold uppercase">
                  {slide.cityName}
                </h1>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="max-w-[1280px] m-auto relative">
        <Form />
      </div>
    </main>
  );
};

export default Hero;
