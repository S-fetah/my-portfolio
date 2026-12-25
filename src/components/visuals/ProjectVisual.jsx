import PropTypes from "prop-types";
import SmartImage from "../common/SmartImage";
import styles from "./ProjectVisual.module.css";

const SCREENS = {
  locaplus: {
    image: "locaplusDashboard",
    alt: "LocaPlus dashboard listing today's departures and returns by number plate, with demo data",
  },
  jarvis: {
    image: "jarvis",
    alt: "Jarvis chat listing three large folders and which ones are safe to delete, before asking for approval",
  },
};

/* Employer work: show only what the public product offers, nothing internal. */
function Products({ items }) {
  return (
    <ul className={styles.products}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

Products.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
};

function Scores({ evaluation }) {
  return (
    <figure className={styles.scores}>
      <figcaption>
        <strong>Closeness to reference answers</strong>
        <span>{evaluation.caption}</span>
      </figcaption>
      <dl>
        {evaluation.rows.map((row) => (
          <div key={row.label} className={row.own ? styles.own : undefined}>
            <dt>{row.label}</dt>
            <dd>
              <span
                className={styles.bar}
                style={{ width: `${row.value * 85}%` }}
                aria-hidden="true"
              />
              {row.value.toFixed(3)}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

Scores.propTypes = { evaluation: PropTypes.object.isRequired };

function ProjectVisual({ project, priority = false }) {
  const screen = SCREENS[project.visual];
  return (
    <div className={`${styles.frame} ${screen ? styles.screenFrame : ""}`}>
      {project.visual === "fennec" && <Products items={project.products} />}
      {project.visual === "saha" && <Scores evaluation={project.evaluation} />}
      {screen && (
        <SmartImage
          image={screen.image}
          alt={screen.alt}
          sizes="(min-width: 960px) 840px, 92vw"
          className={styles.screen}
          priority={priority}
        />
      )}
    </div>
  );
}

ProjectVisual.propTypes = {
  project: PropTypes.object.isRequired,
  priority: PropTypes.bool,
};

export default ProjectVisual;
