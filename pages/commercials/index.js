import { useEffect, useRef } from "react";
import { VideoLayout, SocialLinks } from "src/components";
import { video } from "src/constants/commercials";
import styles from "./Commercials.module.scss";

const Commercials = () => {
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
            poster="/mobile-commercial-poster.jpg"
            className={styles["section-hero-video"]}
            src="/k-commercials.mp4"
          ></video>
        </div>
        <div className={styles["section-hero-container"]}>
          <div className={styles["section-hero-content"]}>
            <div>
              <h1 className={styles["section-hero-header"]}>
                Commercial Videos
              </h1>
              <p className={styles["section-hero-info"]}>
                When you choose Kerrigan Production, you're choosing a team that
                has worked with major artists and businesses such as &nbsp;
                <span>
                  Ferla Bikes, Michael Kors, Michael Kors, and others.
                </span>
              </p>
              <a href="#commercials-video" className={styles["scroll"]}></a>
            </div>
            <SocialLinks layout="horizontal" />
          </div>
        </div>
      </section>
      <section className={styles["section-commercials"]} id="commercials-video">
        <VideoLayout array={video} />
      </section>
    </main>
  );
};

export default Commercials;
