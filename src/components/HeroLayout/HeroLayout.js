import { useRouter } from "next/router";

import { SocialLinks } from "src/components";
import styles from "./HeroLayout.module.scss";

export const HeroLayout = ({ title, info }) => {
  return (
    <div className={styles["container"]}>
      <div>
        {title && (
          <h2
            className={`${styles["header"]} ${info ? "" : styles["no-margin"]}`}
          >
            {title}
          </h2>
        )}
        {info && <p className={styles["info"]}>{info}</p>}
      </div>
      <SocialLinks layout="horizontal" />
    </div>
  );
};
