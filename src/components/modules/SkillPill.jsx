import React from "react";
import styles from "../modules/SkillPill.module.css";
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

/**
 * داده‌ها را همینجا تغییر بده/اضافه کن.
 * - name: اسم مهارت
 * - level: Beginner | Intermediate | Advanced | Expert
 * - details: مواردی که بلدی (به صورت چیپ نمایش داده میشه)
 * - Icon: یک کامپوننت SVG کوچک
 */
const SKILLS = [
  {
    name: "CSS",
    level: "Advanced",
    details: ["Flexbox", "Grid", "Responsive", "Animations", "Variables"],
    Icon: Code2,
  },
  {
    name: "HTML",
    level: "Expert",
    details: ["Semantic", "SEO", "Accessibility", "Forms", "Media"],
    Icon: FileCode,
  },
  {
    name: "JavaScript",
    level: "Intermediate",
    details: ["ES6+", "DOM", "Fetch", "Async/Await", "Modules"],
    Icon: Braces,
  },
  {
    name: "Python",
    level: "Intermediate",
    details: ["Classes", "ORM", "CMS", "", "Modules"],
    Icon: Braces,
  },
  {
    name: "JavaScript",
    level: "Intermediate",
    details: ["ES6+", "DOM", "Fetch", "Async/Await", "Modules"],
    Icon: Braces,
  },
];

function SkillPill({ skillName, skillData }) {
  // console.log(skillData)
  const SkillIcon = skillData.icon;

  return (
    <div
      className={styles.skillCapsule}
    >
      <div className={styles.left_capsule} style={{
        border: `1px solid ${skillData.color}`,
        boxShadow: `${skillData.bgColor} 0 4px 15px, inset 0 1px 0 rgba(255, 255, 255, 0.05)`,
      }}>
        <SkillIcon size={20} color={skillData.color} style={{background: `${skillData.bgColor}`}} className={styles.skillIcon}/>
        <label htmlFor={SkillIcon}>{skillName}</label>
      </div>

      <div className={styles.right_capsule} style={{
        border: `1px solid ${skillData.color}`,
        boxShadow: `${skillData.bgColor} 0 4px 15px, inset 0 1px 0 rgba(255, 255, 255, 0.05)`,
      }}>
        <span>{skillData.level}</span>
        <div className={styles.indicator} style={{background: `${skillData.color}`}}></div>

      </div>
    </div>
  );
}

export default SkillPill;
