import styles from "./Input.module.scss";

export const Input = ({ type, text, name, required }) => {
  return (
    <>
      {type === "textarea" ? (
        <textarea
          placeholder={text}
          className={styles["textarea"]}
          id={name}
          cols="30"
          rows="10"
          name={name}
          required={required}
          maxLength={1000}
        ></textarea>
      ) : (
        <input
          placeholder={text}
          type={type}
          className={styles["input"]}
          name={name}
          id={name}
          required={required}
          maxLength={100}
        />
      )}
    </>
  );
};
