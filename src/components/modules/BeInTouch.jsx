import styles from "../modules/BeInTouch.module.css";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { MdTouchApp } from "react-icons/md";


function BeInTouch() {
  return (
    <div className={styles.contactWrapper}>
      <h2>Let's get in touch <i><MdTouchApp/></i></h2>
      <div className={styles.email_call_div}>
        <div className={styles.emailDiv}>
          <i><MdEmail /></i>
          <a href="mailto:kiarash.afroogh82@gmail.com">
            kiarash.afroogh82@gmail.com
          </a>
        </div>
        <div className={styles.callDiv}>
          <i><FaPhone /></i>
          <p>0933 222 8095</p>
        </div>
      </div>
    </div>
  );
}

export default BeInTouch;
