import { useEffect, useRef } from "react";
import { VideoLayout, SocialLinks } from "src/components";
import { video } from "src/constants/music";
import styles from "./Music.module.scss";

const Music = () => {
  const videoRef = useRef(null);
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  }, []);
  return (
    <main>
      <section className={styles["section-hero"]}>
        <div className={styles["section-hero-video-wrapper"]}>
          <video
            ref={videoRef}
            playsInline
            loop
            muted
            controls={false}
            poster="/mobile-music-poster.jpg"
            className={styles["section-hero-video"]}
            src="/video-hero.mp4"
          ></video>
        </div>
        <div className={styles["section-hero-container"]}>
          <div className={styles["section-hero-content"]}>
            <div>
              <h1 className={styles["section-hero-header"]}>Music Videos</h1>
              <p className={styles["section-hero-info"]}>
                When you choose Kerrigan Production, you're choosing a team that
                has worked with major artists and businesses such as &nbsp;
                <span>
                  @wizkhalifa, @methodmanofficial, @famousdex, @nolimitherbo,
                  @michaelkors, and @ramtrucks.
                </span>
              </p>
              <a href="#music-video" className={styles["scroll"]}></a>
            </div>
            <SocialLinks layout="horizontal" />
          </div>
        </div>
      </section>
      <section className={styles["section-music"]} id="music-video">
        <VideoLayout array={video} />
      </section>
    </main>
  );
};

export default Music;
