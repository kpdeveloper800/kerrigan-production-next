import Link from "next/link";
import { BtnArrow } from "src/Icons";
import styles from "./BtnLink.module.scss";

export const BtnLink = ({ href, text }) => {
  return (
    <Link href={href}>
      <a className={styles["link"]}>
        <BtnArrow />
        {text}
      </a>
    </Link>
  );
};
