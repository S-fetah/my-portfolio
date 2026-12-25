import { EXPERIENCE } from "../../data/content";
import Link from "../../router/Link";
import styles from "./Experience.module.css";

function Experience() {
  return (
    <section
      id="experience"
      className="section container spine"
      aria-labelledby="experience-heading"
    >
      <h2 id="experience-heading" className="sticky">Experience and education</h2>
      <ol className="rows">
        {EXPERIENCE.map((item) => (
          <li key={item.title}>
            <p className={styles.period}>{item.period}</p>
            <div className={styles.body}>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              {item.points.length > 0 && (
                <ul className="bullets">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              {item.link && (
                <p>
                  <Link to={item.link.to}>{item.link.label}</Link>
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Experience;
