import { useState } from "react";

import { TestimonialsLayout, HeroLayout } from "src/components";
import {
  testimonialsInitial,
  testimonialsRest,
} from "src/constants/testimonials";

import styles from "./Testimonials.module.scss";

const Testimonials = () => {
  const [isFullTestimonials, setIsFullTestimonials] = useState(false);
  const handleCLick = () => {
    setIsFullTestimonials(!isFullTestimonials);
  };

  return (
    <main>
      <section className={styles["section-testimonials"]}>
        <img
          className="background-image"
          src="/section-testimonials.jpg"
          alt=""
        />
        <HeroLayout
          title="Our Clients Say"
          info='Our clients consistently praise our work, from comments like "The
              video is insane 🔥💥" to "I think this might be my favorite video
              so far! Everything from the angles to the edits are on point!"'
        />
        <div className={styles["section-testimonials-reviews"]}>
          <div className={styles["section-testimonials-masonry"]}>
            <TestimonialsLayout array={testimonialsInitial} />
            {!!isFullTestimonials && (
              <TestimonialsLayout array={testimonialsRest} />
            )}
          </div>
          <button
            onClick={handleCLick}
            className={styles["section-testimonials-btn"]}
          >
            {!!isFullTestimonials ? "HIDE" : "SHOW MORE"}
          </button>
        </div>
      </section>
    </main>
  );
};

export default Testimonials;
