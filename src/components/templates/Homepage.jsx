import { useState } from "react";
import styles from "../templates/HomePage.module.css";
import AboutMe from "../modules/AboutMe";
import BeInTouch from "../modules/BeInTouch";
import LeftCircle from "../modules/LeftCircle";
import RightCircle from "../modules/RightCircle";

function Homepage() {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <>
      <div className={styles.nameDiv}>
        <p>Hi, I'm Kiarash 👋</p>
      </div>

      <div className={styles.fieldDiv}>
        <p className={[styles.specialtyP, styles.text_glow].join(" ")}>Front-End Developer,</p>
        <p>tech-savy and not a bailer.</p>
      </div>
      <div className={styles.circlesWrapper}>
        <LeftCircle isHovered={isHovered} setIsHovered={setIsHovered} />
        <RightCircle isHovered={isHovered} setIsHovered={setIsHovered} />
      </div>

      <AboutMe />
      <BeInTouch />
    </>
  );
}

export default Homepage;
