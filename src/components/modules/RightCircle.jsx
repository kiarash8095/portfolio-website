import styles from "../modules/Circles.module.css";

function RightCircle({ isHovered, setIsHovered }) {
  const soft_skills = [
    "Problem-Solving",
    "Creative",
    "Forward-Thinking",
    "OnTime",
    "Team-Work",
  ];
  const angleStep = 360 / soft_skills.length;

  return (
    <div className={styles.rightWrapper}>
      <div
        className={styles.circle}
        onMouseOver={() => setIsHovered(true)}
        onMouseOut={() => setIsHovered(false)}
      >
        <h2>Soft Skills</h2>
      </div>

      <div className={styles.rotating}>
        {soft_skills.map((name, index) => {
          const angle = angleStep * index;
          return (
            <div
              key={index}
              className={styles.line}
              style={{ transform: `rotate(${angle}deg) translate(17.5vw)` }}
            >
              <span
                className={styles.label}
                style={{ transform: "rotate(180deg)" }}
              >
                {name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RightCircle;
