import {
  Clock,
  Users,
  Lightbulb,
  Palette,
} from "lucide-react";
import { SiHyperskill } from "react-icons/si";

import styles from "../modules/SoftSkills.module.css";

function SoftSkills() {
  const softSkills = [
    {
      name: "Punctual",
      icon: Clock,
      description: "Always deliver on time with quality",
    },
    {
      name: "Team Work",
      icon: Users,
      description: "Collaborate effectively with diverse teams",
    },
    {
      name: "Forward-thinking",
      icon: Lightbulb,
      description: "Anticipate challenges and plan ahead",
    },
    {
      name: "Creative",
      icon: Palette,
      description: "Innovative solutions to complex problems",
    },
  ];
  return (
    <div className={styles.wrapper}>
      <div className={styles.inner_soft_skills}>
        <i>
          <SiHyperskill size={30} />
        </i>
        <div>
          <h1>Soft Skills</h1>
          <p>Professional Attributes</p>
        </div>
      </div>

      <div className={styles.softSkills_wrapper}>
        {softSkills.map((skill) => {
          const SkillIcon = skill.icon;
          return (
            <div className={styles.softSkillDiv} key={skill.name}>
              <div className={styles.iconDiv}>
                <SkillIcon color="#0984E3" size={35}/>
              </div>
              <p className={styles.skillName}>{skill.name}</p>
              <p className={styles.skillDesc}>{skill.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SoftSkills;
