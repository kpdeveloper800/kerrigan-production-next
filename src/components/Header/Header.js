import Link from "next/link";
import { useState, useEffect } from "react";
import { Navbar } from "src/components";
import { Logo, MenuIcon } from "src/Icons";
import styles from "./Header.module.scss";

export const Header = () => {
  const [menuOn, setMenuOn] = useState(false);
  const [scrollTop, setScrollTop] = useState(false);

  const handleClick = () => {
    setMenuOn(true);
  };

  useEffect(() => {
    const handleScroll = (event) => {
      if (window.scrollY > 24) {
        setScrollTop(true);
      } else {
        setScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`${styles["header"]} ${scrollTop ? styles["sticky"] : ""}`}
    >
      <div className={styles["container"]}>
        <Link href="/">
          <a className={styles["logo-link"]}>
            <Logo />
          </a>
        </Link>
        <Navbar menuOn={menuOn} setMenuOn={setMenuOn} />
        <button onClick={handleClick} className={styles["menu-btn"]}>
          <MenuIcon />
        </button>
        <Link href="/contact">
          <a className={styles["btn"]}>BOOK NOW</a>
        </Link>
      </div>
    </header>
  );
};
