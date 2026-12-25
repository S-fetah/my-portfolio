import { useMemo } from "react";
import PropTypes from "prop-types";
import SmartImage from "../components/common/SmartImage";
import ProjectVisual from "../components/visuals/ProjectVisual";
import { FLAGSHIP_PROJECTS } from "../data/content";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { getMetaForPath } from "../lib/seo";
import Link from "../router/Link";
import styles from "./CaseStudyPage.module.css";

function Section({ title, children }) {
  return (
    <section className={`spine ${styles.section}`}>
      <h2 className="sticky">{title}</h2>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

Section.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

/* Extra screenshots, shown after "My part". */
const FIGURES = {
  locaplus: [
    {
      image: "locaplusReservations",
      caption: "The reservation list an agency works from. Demo data.",
      alt: "LocaPlus reservation list with vehicle, period, status and amount, using demo data",
    },
    {
      image: "locaplusOperator",
      caption:
        "The separate dashboard for running the platform: payments, renewals and agencies to call. All agencies and amounts are invented.",
      alt: "LocaPlus operator dashboard with monthly payments, a to-do list and upcoming renewals, using demo data",
    },
  ],
  jarvis: [
    {
      image: "jarvisApproval",
      caption: "The next step: Jarvis stops and shows the exact command. Nothing runs until I approve it. Demo conversation.",
      alt: "Jarvis paused on an approval window that shows the exact delete command, with Deny and Approve buttons",
    },
  ],
};

const paragraphs = (items) => items.map((text) => <p key={text}>{text}</p>);

function CaseStudyPage({ project }) {
  const meta = useMemo(() => getMetaForPath(project.route), [project.route]);
  useDocumentMeta(meta);

  const { problem, decisions, result, limits } = project.caseStudy;
  const position = FLAGSHIP_PROJECTS.findIndex((item) => item.id === project.id);
  const next = FLAGSHIP_PROJECTS[(position + 1) % FLAGSHIP_PROJECTS.length];

  return (
    <article className="container">
      <header className={`spine ${styles.header}`}>
        <div className={styles.lead}>
          <h1>{project.title}</h1>
          <p>{project.headline}.</p>
        </div>
        <dl className={styles.facts}>
          <div>
            <dt>My role</dt>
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
            <dd>{project.stack.join(", ")}</dd>
          </div>
          {project.links.length > 0 && (
            <div>
              <dt>Links</dt>
              {project.links.map((link) => (
                <dd key={link.url}>
                  <a href={link.url}>{link.label}</a>
                </dd>
              ))}
            </div>
          )}
        </dl>
        <div className={styles.visual}>
          <ProjectVisual project={project} priority />
        </div>
      </header>

      <Section title={project.confidential ? "The product" : "The problem"}>{paragraphs(problem)}</Section>

      <Section title="My part">
        <ul className="bullets">
          {project.contributions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      {FIGURES[project.visual]?.map((figure) => (
        <figure key={figure.image} className={`spine ${styles.section} ${styles.figure}`}>
          <figcaption>{figure.caption}</figcaption>
          <SmartImage
            image={figure.image}
            alt={figure.alt}
            sizes="(min-width: 960px) 840px, 92vw"
          />
        </figure>
      ))}

      {decisions.length > 0 && (
        <Section title="Key decisions">
          {decisions.map((decision) => (
            <div key={decision.title}>
              <h3>{decision.title}</h3>
              <p>{decision.body}</p>
            </div>
          ))}
        </Section>
      )}

      <Section title="Where it stands">{paragraphs(result)}</Section>
      <Section title={project.confidential ? "What I keep private" : "Limits"}>{paragraphs(limits)}</Section>

      <nav className={`spine ${styles.next}`} aria-label="Case studies">
        <p>Next case study</p>
        <div>
          <Link to={next.route}>{next.title}</Link>
          <p>{next.headline}.</p>
        </div>
      </nav>
    </article>
  );
}

CaseStudyPage.propTypes = {
  project: PropTypes.object.isRequired,
};

export default CaseStudyPage;
