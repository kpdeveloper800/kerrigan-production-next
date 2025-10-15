import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import { Quotes, PlayIcon, PauseIcon, Star } from "src/Icons";

import styles from "./TestimonialsLayout.module.scss";

export const TestimonialsLayout = ({ array }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const videoRef = useRef();

  const handlePlayPause = (id) => {
    videoRef.current?.pause();
    setIsPlaying(false);
    flushSync(() => {
      setIndex(id);
    });
    if (isPlaying && id === index) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return array.map(({ title, content, client, src, poster }, id) => {
    return !src ? (
      <div key={client} className={styles["text-review"]}>
        <h3 className={styles["text-review-title"]}>{title}</h3>
        <p className={styles["text-review-info"]}>{content}</p>
        <div className={styles["text-review-wrapper"]}>
          <span className={styles["text-review-note"]}>{client}</span>
          <Quotes />
        </div>
      </div>
    ) : (
      <div className={styles["video-review"]} key={client}>
        <div className={styles["video-review-container"]}>
          <video
            ref={id === index ? videoRef : null}
            className={styles["video-review-video"]}
            src={src}
            poster={poster}
            onEnded={() => setIsPlaying(false)}
            onClick={() => handlePlayPause(id)}
          ></video>
        </div>
        <div className={styles["video-review-controls"]}>
          <h3 className={styles["video-review-title"]}>{client}</h3>
          <div className={styles["video-review-content"]}>
            <button
              className={styles["video-review-btn"]}
              onClick={() => handlePlayPause(id)}
            >
              {isPlaying && index === id ? <PauseIcon /> : <PlayIcon />}
            </button>
            <div className={styles["video-review-wrapper"]}>
              <span className={styles["video-review-info"]}>{content}</span>
              <div className={styles["video-review-stars"]}>
                <Star />
                <Star />
                <Star />
                <Star />
                <Star />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  });
};
