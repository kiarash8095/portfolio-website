import SkillPill from "../modules/SkillPill";
import styles from "../templates/Skills.module.css";
import {
  Code2,
  FileCode,
  Braces,
  Database,
  GitBranch,
  Layers,
  Clock,
  Users,
  Lightbulb,
  Palette,
  Cpu,
  Globe,
  Terminal,
  Workflow,
  Star,
  Zap,
  Target,
  Sparkles,
} from "lucide-react";
import { FaPython } from "react-icons/fa";
import { FaCss3 } from "react-icons/fa";
import { FaHtml5 } from "react-icons/fa";
import { SiDjango } from "react-icons/si";
import { IoLogoJavascript } from "react-icons/io";
import { FaReact } from "react-icons/fa";
import { FaGitAlt } from "react-icons/fa";
import SoftSkills from "../modules/SoftSkills";
import Tools_Tech from "../modules/Tools_Tech";

function Skills() {
  const skills = {
    Python: {
      level: "Advanced",
      icon: FaPython,
      color: "#3776AB",
      bgColor: "#3777ab52",
    },
    HTML: {
      level: "Expert",
      icon: FaHtml5,
      color: "#E34F26",
      bgColor: "#e34f2659",
    },
    CSS: {
      level: "Expert",
      icon: FaCss3,
      color: "#1572B6",
      bgColor: "#1573b656",
    },
    JavaScript: {
      level: "Expert",
      icon: IoLogoJavascript,
      color: "#F7DF1E",
      bgColor: "#f7de1e56",
    },
    Django: {
      level: "Beginner",
      icon: SiDjango,
      color: "#1a865d",
      bgColor: "#092e2054",
    },
    "React.js": {
      level: "Intermediate",
      icon: FaReact,
      color: "#61DAFB",
      bgColor: "#61dafb3b",
    },
    Git: {
      level: "Intermediate",
      icon: FaGitAlt,
      color: "#F05032",
      bgColor: "#f04e3233",
    },
  };

  



  return (
    <div className={styles.skillsWrapper}>
      <div className={styles.introH2}>
        <h2 className={[styles.secondH2, styles.text_glow].join(" ")}>
          Skills{" "}
        </h2>
        <h2> & Abilities</h2>
      </div>
      <div className={styles.line}></div>

      <p className={styles.skillsDesc}>
        A combination of technical expertise and interpersonal skills that
        enable me to deliver exceptional results in every project.
      </p>

      <div className={styles.cardWrapper}>
        <div className={styles.card1}>
          <div className={styles.innerCard1}>
          <i>

            <Cpu size={30} color="#0984E3" className={styles.cpu_icon} />
          </i>
            <div className={styles.h2_span_div}>
              <h2>Hard Skills</h2>
              <span>Technical expertise & proficiency levels</span>
            </div>
          </div>
        </div>

        <div className={styles.card2}>
          <div className={styles.skills}>
            {Object.entries(skills).map(([skillName, skillData]) => {
              console.log(skills[skillName]);
              return <SkillPill skillName={skillName} skillData={skillData} />;
            })}
          </div>
        </div>
      </div>

      <SoftSkills/>
      <Tools_Tech/>


    </div>
  );
}

export default Skills;
