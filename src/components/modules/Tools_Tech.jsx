import styles from "../modules/Tools_Tech.module.css";

import {
  Database,
  GitBranch,
  Palette,
  Cpu,
  Globe,
  Workflow,
} from "lucide-react";

function Tools_Tech() {
  const technologies = [
    { name: "VS Code", icon: Cpu },
    { name: "Figma", icon: Palette },
    { name: "GitHub", icon: GitBranch },
    { name: "Webpack", icon: Workflow },
    { name: "Docker", icon: Database },
    { name: "AWS", icon: Globe },
  ];

  return (
    <div className={styles.techsWrapper}>
      <div className={styles.innerTechIntro}>
        <p>Tools &</p>
        <p className={[styles.tech_text, styles.text_glow].join(" ")}>
          {" "}
          Technologies
        </p>
      </div>

      <div className={styles.tech_capsules_div}>
        {technologies.map((item) => {
          const TechIcon = item.icon;

          return (
            <div
              className={[styles.tech_capsule, styles.glass_card].join(" ")}
              key={item.name}
            >
              <i>
                <TechIcon className={styles.techIcon}size={21} color="#0984E3"/>
              </i>
              <p>{item.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Tools_Tech;
