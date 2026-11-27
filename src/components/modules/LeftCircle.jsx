import { useState } from "react";
import styles from "../modules/Circles.module.css";

function LeftCircle({ isHovered, setIsHovered }) {
  const hard_skills = [
    "CSS",
    "HTML",
    "JavaScript",
    "Python",
    "Django",
    "React",
  ];
  const angleSteps = 360 / hard_skills.length;

  return (
    <div className={styles.leftWrapper}>
      <div
        className={styles.circle}
        onMouseOver={() => setIsHovered(true)}
        onMouseOut={() => setIsHovered(false)}
      >
        <h2>Hard Skills</h2>
      </div>

      <div className={styles.rotating}>
        {hard_skills.map((name, index) => {
          const angle = angleSteps * index;
          return (
            <div
              key={index}
              className={styles.line}
              style={{ transform: `rotate(${angle}deg) translate(17.5vw)` }}
            >
              <span className={styles.label}>{name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LeftCircle;
