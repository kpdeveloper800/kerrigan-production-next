import { useState } from "react";
import { PlayBtn } from "src/Icons";
import { VideoCarousel } from "src/features";

import styles from "./VideoLayout.module.scss";

export const VideoLayout = ({ array }) => {
  const [isModalVideoOpen, setIsModalVideoOpen] = useState(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  const handleOpenModal = (index) => {
    setActiveVideoIndex(index);
    setIsModalVideoOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalVideoOpen(false);
  };

  return (
    <div className={styles["container"]}>
      {array.map((item, index) => {
        return (
          <div
            className={`${styles["card"]} ${
              item.fullSize ? styles["fullsize"] : ""
            }`}
            key={item.src}
            tabIndex=""
            onClick={() => handleOpenModal(index)}
          >
            <div className={styles["image-container"]}>
              <img
                className={styles["image"]}
                src={item.src}
                alt="Music video preview"
              />
            </div>
            <h4 className={styles["title"]}>{item.title}</h4>
            <span className={styles["note"]}>by Kerrigan Production</span>
            <button className={styles["button"]}>
              <PlayBtn />
            </button>
          </div>
        );
      })}
      {isModalVideoOpen && (
        <VideoCarousel
          onClose={handleCloseModal}
          activeIndex={activeVideoIndex}
          array={array}
        ></VideoCarousel>
      )}
    </div>
  );
};
