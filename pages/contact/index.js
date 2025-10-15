import { Form, ContactLabel } from "src/components";
import styles from "./Contact.module.scss";

const Contact = () => {
  return (
    <main>
      <section className={styles["section-contact"]}>
        <img className="background-image" src="/section-contact.jpg" alt="" />
        <h2 className={styles["section-contact-header"]}>Contact Us</h2>
        <p className={styles["section-contact-info"]}>
          Let's bring your vision to life together!
        </p>
        <div className={styles["section-contact-container"]}>
          <ContactLabel />
          <Form />
        </div>
      </section>
    </main>
  );
};

export default Contact;
