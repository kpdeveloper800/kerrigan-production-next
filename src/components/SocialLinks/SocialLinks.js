import { YouTube, Instagram, Facebook } from "src/Icons";
import styles from "./SocialLinks.module.scss";

export const SocialLinks = ({ layout, className = "" }) => {
  return (
    <div className={`${styles[layout]} ${className}`}>
      <a
        href="https://www.youtube.com/@kerriganproduction8064"
        target="_blank"
        className={styles["link"]}
      >
        <YouTube />
      </a>
      <a
        href="https://www.instagram.com/kerrigan_production/"
        target="_blank"
        className={styles["link"]}
      >
        <Instagram />
      </a>
      <a
        href="https://www.facebook.com/kerriganproduction/"
        target="_blank"
        className={styles["link"]}
      >
        <Facebook />
      </a>
    </div>
  );
};
