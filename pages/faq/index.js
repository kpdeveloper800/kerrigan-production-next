import { useState } from "react";
import { HeroLayout, Accordion } from "src/components";
import { faqFirstColumn, faqSecondColumn } from "src/constants/faq";
import styles from "./Faq.module.scss";

const Faq = () => {
  const [detailsOn, setDetailsOn] = useState(false);
  const [activeIndex, setActiveIndex] = useState(false);

  return (
    <main>
      <section className={styles["section-faq"]}>
        <img className="background-image" src="/section-faq.jpg" alt="" />
        <div className={styles["section-faq-container"]}>
          <HeroLayout title="Frequently Asked Questions" />
          <div className={styles["section-faq-content"]}>
            <Accordion
              array={faqFirstColumn}
              detailsOn={detailsOn}
              setDetailsOn={setDetailsOn}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
            />
            <Accordion
              array={faqSecondColumn}
              detailsOn={detailsOn}
              setDetailsOn={setDetailsOn}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Faq;
