import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css"; // Default Swiper styles
import "swiper/css/navigation"; // Navigation styles
import "./style.scss"; // ✅ our own custom CSS

const Carousel = () => {
  const images = [
    "./download (1).jpeg",
    "./download (2).jpeg",
    "./download (3).jpeg",
    "./download (4).jpeg",
    "./download (5).jpeg",
    "./download.jpeg",
    "./images (1).jpeg",
    "./images (2).jpeg",
    "./images (3).jpeg",
    "./monalisa-gudducd3.gif",
  ];

  return (
    <div className="carousel-outer">
      <div className="carousel-inner">
        <Swiper
          className="custom-swiper"
          modules={[Autoplay, Navigation]}
          navigation
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <img src={img} alt={`slider ${index + 1}`} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Carousel;
