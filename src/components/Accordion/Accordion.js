import { BtnArrow } from "src/Icons";
import styles from "./Accordion.module.scss";

export const Accordion = ({
  array,
  detailsOn,
  setDetailsOn,
  activeIndex,
  setActiveIndex,
}) => {
  const handleClick = (id) => {
    setDetailsOn(true);
    id === activeIndex && setDetailsOn(!detailsOn);
    setActiveIndex(id);
  };

  return (
    <ul className={styles["content"]}>
      {array.map(({ question, answer, id }) => {
        return (
          <li className={styles["card"]} key={id}>
            <button
              className={`${styles["card-btn"]} ${
                styles[detailsOn ? "" : "closed"]
              }`}
              onClick={() => handleClick(id)}
            >
              <h4 className={styles["card-title"]}>{question}</h4>
              <BtnArrow
                rotate={activeIndex === id && detailsOn ? "up" : "down"}
              />
            </button>
            {!!(activeIndex === id) && (
              <p
                className={`${styles["card-info"]} ${
                  styles[detailsOn ? "" : "hidden"]
                }`}
              >
                {answer}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
};
