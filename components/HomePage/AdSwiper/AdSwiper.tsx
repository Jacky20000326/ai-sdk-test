"use client";
import style from "./AdSwiper.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation, Pagination, Scrollbar } from "swiper/modules";

const imgSourcesList = [
  {
    title: "點數換幣，有點賺1",
    content: "不需額外成本輕鬆入場1",
  },
  {
    title: "點數換幣，有點賺2",
    content: "不需額外成本輕鬆入場2",
  },
  {
    title: "點數換幣，有點賺3",
    content: "不需額外成本輕鬆入場3",
  },
];

const newImgSourcesList = [...imgSourcesList, ...imgSourcesList];

export const AdSwiper = () => {
  return (
    <Swiper
      effect="coverflow"
      modules={[Navigation, Pagination, Scrollbar]}
      slidesPerView={3}
      centeredSlides={true}
      navigation
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true }}
      onSwiper={(swiper) => console.log(swiper)}
      loop={true}
      onSlideChange={() => console.log("slide change")}
    >
      {newImgSourcesList.map((detail, index) => (
        <SwiperSlide key={index}>
          <div className={style.swiper_container}>
            <div>{detail.title}</div>
            <div>{detail.content}</div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};
