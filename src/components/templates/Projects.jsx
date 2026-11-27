import styles from '../templates/Projects.module.css'

function Projects() {
  return (
    <div className={styles.projects_wrapper}>
      <div className={styles.project_card}>
        <img src="./src/assets/cv.png" alt="" />
        <div className={styles.project_info}>
          <p className={styles.title}>فروشگاه چاپار چرم</p>
          <p className={styles.desc}>این سایت برای فروشگاه لباس های چرمی است</p>
          <div className={styles.used_langs}></div>
        </div>

      </div>
    </div>
  )
}

export default Projects