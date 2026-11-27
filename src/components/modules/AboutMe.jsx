import styles from "../modules/AboutMe.module.css";

function AboutMe() {
  return (
    <div className={styles.card}>
      <img src="./src/assets/my_image.png" alt="My Image" />
      <div>
        <h2 className={styles.my_name}>Kiarash Afroogh</h2>
        <h3 className={styles.role}>Front-End Developer</h3>
        <p className={styles.bio}>
            I'm Kiarash specialized in developing front-end websites
            using modern and forward-thinking methods and frameworks like React
            and Next.js , no doubt are there magical HTML and CSS codes hanging around too.
          </p>
          <div className={styles.socials}>
            
          </div>
      </div>
    </div>
  );
}

export default AboutMe;
