import { useRef, useState } from "react";
import { Input } from "src/components";
import styles from "./Form.module.scss";

export const Form = () => {
  const formRef = useRef();
  const [isSending, setIsSending] = useState(false);
  const [sendingStatus, setSendingStatus] = useState("");

  function clearFormData() {
    formRef.current.elements.userName.value = "";
    formRef.current.elements.userEmail.value = "";
    formRef.current.elements.userPhone.value = "";
    formRef.current.elements.userMessage.value = "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSending(true);
    const data = {
      userName: formRef.current.elements.userName.value,
      userEmail: formRef.current.elements.userEmail.value,
      userPhone: formRef.current.elements.userPhone.value,
      userMessage: formRef.current.elements.userMessage.value,
    };

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      const emailId = await response.json();
      if (emailId.id) setSendingStatus("Email was successfully sent!");
      clearFormData();
    } catch {
      setSendingStatus("Something went wrong! Try again later.");
    }
    setIsSending(false);
  }

  return (
    <form className={styles["form"]} ref={formRef} onSubmit={handleSubmit}>
      <Input type="text" text="Enter your name" name="userName" />
      <Input
        type="email"
        text="Enter your e-mail *"
        name="userEmail"
        required={true}
      />
      <Input
        type="text"
        text="Enter your phone *"
        name="userPhone"
        required={true}
      />
      <Input
        type="textarea"
        text="Tell us about your needs"
        name="userMessage"
        required={false}
      />
      <div className={styles["agreement"]}>
        <label className={styles["agreement-content"]}>
          <input type="checkbox" required></input>I agree with processing of my
          personal data
        </label>
      </div>
      <div className={styles["btn-wrapper"]}>
        <button
          className={styles["btn-submit"]}
          type="submit"
          disabled={isSending}
        >
          {isSending ? <div className="lds-dual-ring"></div> : "Send"}
        </button>
        {!!sendingStatus && (
          <p className={styles["notification"]}>{sendingStatus}</p>
        )}
      </div>
    </form>
  );
};
