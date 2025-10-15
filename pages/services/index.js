import Link from "next/link";

import { services } from "src/constants/services";
import { HeroLayout } from "src/components";

import styles from "./Services.module.scss";

const Services = () => {
  return (
    <main>
      <section className={styles["section-hero"]}>
        <img className="background-image" src="/section-services.jpg" alt="" />
        <HeroLayout
          title="Services"
          info="At Kerrigan Production, we offer a comprehensive suite of
              production services designed to help artists bring their visions
              to life."
        />
      </section>
      <section className={styles["section-services"]}>
        <ul className={styles["section-services-list"]}>
          {services.map(({ id, title, description }) => {
            return (
              <li className={styles["section-services-card"]} key={id}>
                <div className={styles["section-services-content"]}>
                  <h4 className={styles["section-services-header"]}>{title}</h4>
                  <p className={styles["section-services-info"]}>
                    {description}
                  </p>
                </div>
                <Link href="/contact">
                  <a className={styles["section-services-link"]}>BOOK NOW</a>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <section className={styles["section-cta"]}></section>
    </main>
  );
};

export default Services;
