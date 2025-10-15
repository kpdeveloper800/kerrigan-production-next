import styles from "./ContactLabel.module.scss";

export const ContactLabel = () => {
  return (
    <div className={styles["cta"]}>
      <h6 className={styles["title"]}>LET’S TALK</h6>
      <span className={styles["info"]}>
        Feel free to contact us for any project idea or collaboration
      </span>
    </div>
  );
};
