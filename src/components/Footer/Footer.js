import { SocialLinks } from "src/components";
import styles from "./Footer.module.scss";

export const Footer = () => {
  return (
    <footer className={styles["footer"]}>
      <span className={styles["info"]}>
        © Kerrigan Production, 2023 LA, California
      </span>
      <SocialLinks layout="vertical" />
      <span className={styles["info"]}>
        +1 (323) 717-88-97
        <br />
        kerriganproduction@gmail.com
      </span>
    </footer>
  );
};
