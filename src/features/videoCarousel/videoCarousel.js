import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation, Pagination, Keyboard } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./videoCarousel.module.scss";

export const VideoCarousel = ({ onClose, activeIndex = 0, array }) => {
  useEffect(() => {
    const body = document.querySelector("body");
    body.style.overflow = "hidden";

    return () => (body.style.overflow = "auto");
  }, []);

  useEffect(() => {
    function handleClose(event) {
      if (event.key === "Escape") onClose && onClose();
    }

    document.addEventListener("keydown", handleClose);

    return () => document.removeEventListener("keydown", handleClose);
  }, [onClose]);

  return (
    <div className={styles["root"]}>
      <header className={styles["header"]}>
        <button className={styles["action"]} onClick={onClose}>
          <span className={styles["line"]}></span>
          <span className={styles["line"]}></span>
        </button>
      </header>
      <div className={styles["content"]}>
        <Swiper
          keyboard={{
            enabled: true,
          }}
          slidesPerView={1}
          initialSlide={activeIndex}
          loop
          navigation
          pagination={{ clickable: true }}
          modules={[Navigation, Pagination, Keyboard]}
          className={styles["carousel"]}
          spaceBetween={100}
          style={{
            "--swiper-pagination-color": "#955d1b",
            "--swiper-pagination-bullet-inactive-color": "#c6bdb2",
            "--swiper-pagination-bullet-inactive-opacity": "1",
            "--swiper-pagination-bullet-size": "10px",
            "--swiper-pagination-bullet-horizontal-gap": "6px",
          }}
        >
          {!!array.length &&
            array.map(({ url }) => {
              return (
                <SwiperSlide key={url} className={styles["swiper-slide"]}>
                  <iframe
                    src={url}
                    className={styles["video"]}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </SwiperSlide>
              );
            })}
        </Swiper>
      </div>
    </div>
  );
};
