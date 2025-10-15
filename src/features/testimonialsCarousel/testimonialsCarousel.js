import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { testimonials } from "./constants";
import styles from "./testimonialsCarousel.module.scss";

export const TestimonialsCarousel = () => {
  return (
    <Swiper
      keyboard={{
        enabled: true,
      }}
      centeredSlides
      slidesPerView="auto"
      loop
      navigation
      modules={[Navigation, Keyboard]}
      className={styles["carousel"]}
      spaceBetween={72}
    >
      {!!testimonials.length &&
        testimonials.map(({ title, text, img }) => {
          return (
            <SwiperSlide key={title} className={styles["swiper-slide"]}>
              <div className={styles["card"]}>
                <div className={styles["img-wrapper"]}>
                  <img src={img} alt="Avatar of a client" />
                </div>
                <h4 className={styles["title"]}>{title}</h4>
                <p className={styles["info"]}>{text}</p>
              </div>
            </SwiperSlide>
          );
        })}
    </Swiper>
  );
};
