import PropTypes from "prop-types";
import {
  COMPACT_PROJECTS,
  FLAGSHIP_PROJECTS,
  SELECTED_PROJECTS,
} from "../../data/content";
import Link from "../../router/Link";
import SmartImage from "../common/SmartImage";
import ProjectVisual from "../visuals/ProjectVisual";
import styles from "./Projects.module.css";

function Title({ project }) {
  const url = project.links[0]?.url;
  return <h3>{url ? <a href={url}>{project.title}</a> : project.title}</h3>;
}

Title.propTypes = { project: PropTypes.object.isRequired };

function Projects() {
  const sites = SELECTED_PROJECTS.filter((project) => project.image);
  const others = [
    ...SELECTED_PROJECTS.filter((project) => !project.image),
    ...COMPACT_PROJECTS,
  ];

  return (
    <>
      <section
        id="work"
        className={`container ${styles.flagships}`}
        aria-labelledby="work-heading"
      >
        <h2 id="work-heading" className="visuallyHidden">
          Main projects
        </h2>
        {FLAGSHIP_PROJECTS.map((project) => (
          <article key={project.id} className="spine">
            <div className={styles.about}>
              <h3 className={styles.title}>{project.title}</h3>
              <p>{project.headline}.</p>
              <dl className={styles.facts}>
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>
                    {project.statusLabel}, {project.periodLabel}
                  </dd>
                </div>
                <div>
                  <dt>Built with</dt>
                  <dd>{project.stack.slice(0, 5).join(", ")}</dd>
                </div>
              </dl>
              <Link to={project.route} className={styles.read}>
                {project.confidential
                  ? `About my role at ${project.title}`
                  : `Read the ${project.title} case study`}
              </Link>
            </div>
            <ProjectVisual project={project} />
          </article>
        ))}
      </section>

      <section className="container section spine" aria-labelledby="sites-heading">
        <h2 id="sites-heading" className="sticky">
          Live websites
        </h2>
        <ul className="rows">
          {sites.map((project) => (
            <li key={project.id}>
              <SmartImage
                image={project.image}
                alt={project.imageAlt}
                sizes="(min-width: 720px) 280px, 92vw"
                className={styles.thumb}
              />
              <div className={styles.text}>
                <Title project={project} />
                <p>{project.summary}</p>
                <p className="note">
                  {project.role}. {project.stack.slice(0, 4).join(", ")}.
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section spine" aria-labelledby="more-heading">
        <h2 id="more-heading" className="sticky">
          APIs and smaller projects
        </h2>
        <ul className="rows">
          {others.map((project) => (
            <li key={project.id}>
              <Title project={project} />
              <div className={styles.text}>
                <p>{project.summary}</p>
                <p className="note">{project.stack.slice(0, 5).join(", ")}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default Projects;
