import { Link } from "react-router-dom";
import styles from "../layouts/Layout.module.css";
import { RxHamburgerMenu } from "react-icons/rx";
import { useState } from "react";
import { Backpack } from "lucide-react";

function Layout({ children }) {
  const [isActive, setIsActive] = useState(false);

  const listHandler = () => {
    setIsActive(!isActive);
  };
  return (
    <div className={styles.wrapper}>
      <div className={styles.light}></div>
      <div className={styles.grid}>
        <div className={styles.menuWrapper}>
          <nav>
            <ul>
              <li>
                <Link to={"/my_projects"}>Projects</Link>
              </li>

              <li>
                <Link to={"/skills"}>About Me</Link>
              </li>
            </ul>
          </nav>
          <div className={styles.hidden_list_div}>
            <Link to={"/"}>
              <img
                className={styles.logo}
                src="./src/assets/logo.png"
                alt="Logo Image"
              />
            </Link>

            <button
              style={{ background: "none", border: "none" }}
              onClick={() => listHandler()}
              className={isActive ? styles.hideList : styles.showList}
            >
              <RxHamburgerMenu size={30} />
            </button>
          </div>
          <div
            className={[
              styles.hidden_ul_list,
              isActive ? styles.active : "none",
            ].join(" ")}
          >
            <button
              className={styles.closeListBtn}
              onClick={() => setIsActive(false)}
            >
              close
            </button>
            <ul>
              <li>
                <Link to={"/skills"}>Skills</Link>
              </li>
              <li>
                <Link to={"/projects"}>Projects</Link>
              </li>
              <li>Download CV</li>
            </ul>
          </div>
        </div>

        {children}
      </div>

      <footer className={styles.footer}>
        <p>Developed with mighty power by Kiarash 💪</p>
      </footer>
    </div>
  );
}

export default Layout;
