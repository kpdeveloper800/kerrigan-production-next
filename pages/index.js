import Head from "next/head";

import { TestimonialsCarousel } from "src/features";

import {
  SocialLinks,
  BtnLink,
  Form,
  ContactLabel,
  VideoLayout,
} from "src/components";
import { video } from "src/constants/home";

import styles from "./Home.module.scss";

const Home = () => {
  return (
    <>
      <Head>
        <title>Kerrigan Production</title>
      </Head>
      <main className={styles["main"]}>
        <section className={styles["section-hero"]}>
          <img className="background-image" src="/section-hero.jpg" alt="" />
          <div className={styles["section-hero-container"]}>
            <div className={styles["section-hero-content"]}>
              <div>
                <h1 className={styles["section-hero-header"]}>
                  KERRIGAN PRODUCTION
                </h1>
                <p className={styles["section-hero-info"]}>
                  10 years of experience. 500+ completed projects with 100 000
                  000 total views. Let's create history together!
                </p>
              </div>
              <SocialLinks
                layout="horizontal"
                className={styles["visible-on-mobile"]}
              />
            </div>
            <BtnLink href="/music" text="PORTFOLIO" />
          </div>
        </section>
        <section className={styles["section-video"]}>
          <VideoLayout array={video} />
        </section>
        <section className={styles["section-testimonials"]}>
          <h2 className={styles["section-testimonials-header"]}>
            WHAT OUR CLIENTS SAY
          </h2>
          <TestimonialsCarousel />
        </section>
        <section className={styles["section-contact"]}>
          <img className="background-image" src="/section-contact.jpg" alt="" />
          <h2 className={styles["section-contact-header"]}>CONTACTS</h2>
          <div className={styles["section-contact-container"]}>
            <ContactLabel />
            <Form />
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
