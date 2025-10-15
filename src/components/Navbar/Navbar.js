import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { CloseIcon } from "src/Icons";
import styles from "./Navbar.module.scss";

export const Navbar = ({ menuOn, setMenuOn }) => {
  const navigation = [
    { id: 1, title: "Home", path: "/" },
    { id: 2, title: "Music Videos", path: "/music" },
    { id: 3, title: "Commercials", path: "/commercials" },
    { id: 4, title: "Services", path: "/services" },
    { id: 5, title: "FAQ", path: "/faq" },
    { id: 6, title: "Testimonials", path: "/testimonials" },
    { id: 7, title: "Contacts", path: "/contact" },
  ];

  const { pathname } = useRouter();

  const handleClick = () => {
    setMenuOn(false);
  };

  useEffect(() => {
    document.body.style.overflow = menuOn ? "hidden" : "auto";
  }, [menuOn]);

  return (
    <div className={`${styles["container"]} ${menuOn ? "" : styles["off"]}`}>
      <button onClick={handleClick} className={styles["icon"]}>
        <CloseIcon />
      </button>
      <nav className={styles["nav"]}>
        {navigation.map(({ id, title, path }) => (
          <Link key={id} href={path}>
            <a
              className={`${styles["link"]} ${
                pathname === path ? styles["active"] : ""
              }`}
              onClick={handleClick}
            >
              {title}
            </a>
          </Link>
        ))}
      </nav>
    </div>
  );
};
