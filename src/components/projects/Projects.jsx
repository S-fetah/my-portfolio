import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import PropTypes from "prop-types";
import Link from "../../router/Link";
import StatusBadge from "../common/StatusBadge";
import Reveal from "../common/Reveal";
import SectionHeader from "../common/SectionHeader";
import ProjectTechnicalVisual from "../common/diagrams/ProjectTechnicalVisual";
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
  SELECTED_PROJECTS,
} from "../../data/content";
import styles from "./Projects.module.css";

function FeaturedTechnicalPreview({ project }) {
  const isFennec = project.id === "fennec-platform";

  if (isFennec) {
    return (
      <div className={styles.techPreview} data-project="fennec">
        <div className={styles.techPreviewHeader}>
          <div className={styles.previewMeta}>
            <span className={styles.previewTag}>System Architecture</span>
            <span className={styles.previewContext}>Node.js &amp; NestJS · Multi-Payment Architecture</span>
          </div>
          <StatusBadge status={project.status} kind={project.statusKind} />
        </div>

        <div className={styles.fennecSchematic} aria-hidden="true">
          <div className={styles.schematicTier}>
            <span className={styles.tierLabel}>CLIENT APPLICATIONS</span>
            <div className={styles.tierNodes}>
              <span className={styles.nodeItem}>Web Portal</span>
              <span className={styles.nodeItem}>Mobile Client</span>
            </div>
          </div>

          <div className={styles.schematicDivider}>
            <span className={styles.dividerLine} />
            <span className={styles.protocolBadge}>REST API</span>
            <span className={styles.dividerLine} />
          </div>

          <div className={styles.schematicTier}>
            <span className={styles.tierLabel}>BACKEND PLATFORM API</span>
            <div className={styles.tierGateway}>
              <strong>Node.js &amp; NestJS Core Services</strong>
              <span>Authentication · Pricing Engine · Custom User Workflows</span>
            </div>
          </div>

          <div className={styles.schematicDivider}>
            <span className={styles.dividerLine} />
            <span className={styles.protocolBadge}>Standardized Contracts</span>
            <span className={styles.dividerLine} />
          </div>

          <div className={styles.schematicGrid}>
            <div className={styles.verticalChip}>Flight APIs</div>
            <div className={styles.verticalChip}>Hotel APIs</div>
            <div className={styles.verticalChip}>Transfers</div>
            <div className={styles.verticalChip}>Packages</div>
            <div className={`${styles.verticalChip} ${styles.chipAccent}`}>Travel Services</div>
            <div className={styles.verticalChip}>Ferries</div>
          </div>

          <div className={styles.schematicFooter}>
            <span className={styles.infraNode}>Multi-Payment Gateways</span>
            <span className={styles.infraNode}>Relational Persistence</span>
            <span className={styles.infraNode}>Async Fulfillment</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.techPreview} data-project="saha">
      <div className={styles.techPreviewHeader}>
        <div className={styles.previewMeta}>
          <span className={styles.previewTag}>Multi-Agent Pipeline</span>
          <span className={styles.previewContext}>Master&apos;s Dissertation · Yahia Farès University</span>
        </div>
        <StatusBadge status={project.status} kind={project.statusKind} />
      </div>

      <div className={styles.sahaSchematic} aria-hidden="true">
        <div className={styles.pipelineFlow}>
          <div className={styles.agentNode}>
            <div className={styles.agentTagRow}>
              <span className={styles.agentTag}>01</span>
              <span className={styles.agentLatency}>&lt;0.2s</span>
            </div>
            <span className={styles.agentName}>T5 Grammar</span>
            <span className={styles.agentDesc}>Input sanitization &amp; safety</span>
          </div>

          <span className={styles.flowArrow}>→</span>

          <div className={`${styles.agentNode} ${styles.agentNodeAccent}`}>
            <div className={styles.agentTagRow}>
              <span className={styles.agentTag}>02</span>
              <span className={styles.agentLatency}>&lt;2.0s</span>
            </div>
            <span className={styles.agentName}>Jarvis + LoRA</span>
            <span className={styles.agentDesc}>FAISS 384-dim RAG</span>
          </div>

          <span className={styles.flowArrow}>→</span>

          <div className={styles.agentNode}>
            <div className={styles.agentTagRow}>
              <span className={styles.agentTag}>03</span>
              <span className={styles.agentLatency}>&lt;3.0s</span>
            </div>
            <span className={styles.agentName}>DistilBERT</span>
            <span className={styles.agentDesc}>Sentiment trajectory</span>
          </div>

          <span className={styles.flowArrow}>→</span>

          <div className={styles.agentNode}>
            <div className={styles.agentTagRow}>
              <span className={styles.agentTag}>04</span>
              <span className={styles.agentLatency}>&lt;12s</span>
            </div>
            <span className={styles.agentName}>Mistral 7B</span>
            <span className={styles.agentDesc}>DSM clinical summary</span>
          </div>
        </div>

        <div className={styles.benchmarkBanner}>
          <span className={styles.benchmarkLabel}>Empirical Benchmark on 1,000 Queries:</span>
          <span className={styles.benchmarkScore}>0.811 Cosine Similarity · 0.835 Judge Score</span>
        </div>
      </div>
    </div>
  );
}

FeaturedTechnicalPreview.propTypes = {
  project: PropTypes.object.isRequired,
};

function FeaturedCard({ project, index }) {
  return (
    <article className={styles.featured}>
      <Link
        to={project.route}
        className={styles.coverLink}
        aria-label={`Read the ${project.title} case study`}
      >
        <FeaturedTechnicalPreview project={project} />
      </Link>

      <div className={styles.featuredBody}>
        <div className={styles.featuredHeading}>
          <span className={styles.featuredIndex} aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className={styles.titleArea}>
            <p className={styles.projectCategory}>{project.category}</p>
            <h3>
              <Link to={project.route}>{project.title}</Link>
            </h3>
            {project.headline && (
              <p className={styles.headlineQuote}>&ldquo;{project.headline}&rdquo;</p>
            )}
            <p className={styles.projectRoleContext}>{project.role}</p>
          </div>
        </div>

        <p className={styles.featuredDescription}>{project.description}</p>

        {/* 2-3 Verified Highlights */}
        <div className={styles.highlightsBlock}>
          <span className={styles.highlightsLabel}>Verified highlights:</span>
          <ul className={styles.highlightsList}>
            {project.outcomes.slice(0, 3).map((highlight) => (
              <li key={highlight.slice(0, 30)}>
                <Check size={14} className={styles.checkIcon} aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <dl className={styles.metrics}>
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.footerRow}>
          <ul className={styles.stack} aria-label={`${project.title} stack`}>
            {project.stack.slice(0, 6).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link to={project.route} className={styles.caseLink}>
            Read the case study
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

FeaturedCard.propTypes = {
  project: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
};

function SelectedCard({ project }) {
  return (
    <article className={styles.selected}>
      <div className={styles.selectedVisual}>
        <ProjectTechnicalVisual type={project.diagramType} />
      </div>

      <div className={styles.selectedBody}>
        <div className={styles.selectedMeta}>
          <span className={styles.projectContext}>{project.category}</span>
          <StatusBadge status={project.status} kind={project.statusKind} />
        </div>

        <h3 className={styles.selectedTitle}>{project.title}</h3>
        <p className={styles.selectedSubtitle}>{project.meta}</p>
        <p className={styles.selectedDescription}>{project.description}</p>

        {project.highlights && (
          <ul className={styles.selectedHighlights}>
            {project.highlights.map((item) => (
              <li key={item.slice(0, 25)}>
                <Check size={13} className={styles.checkIcon} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <ul className={styles.tags} aria-label={`${project.title} technologies`}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {project.links && project.links.length > 0 && (
          <div className={styles.linksRow}>
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.externalLink}
              >
                {link.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

SelectedCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    statusKind: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    diagramType: PropTypes.string.isRequired,
    links: PropTypes.arrayOf(PropTypes.object),
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    meta: PropTypes.string.isRequired,
    highlights: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
};

function Projects() {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="sectionInner">
        <SectionHeader
          index="04"
          kicker="Selected work"
          id="work-heading"
          title={
            <>
              Systems built to be{" "}
              <em className="displayItalic">operated in production.</em>
            </>
          }
          lead="Deep architectural case studies, production systems, and an archive of earlier engineering builds — documented with real code, workflows, and benchmarks."
        />

        <div className={styles.sectionLabelRow}>
          <h3 className={styles.sectionLabel}>Featured case studies</h3>
          <span className={styles.sectionCount}>02</span>
        </div>

        <div className={styles.featuredGrid}>
          {FEATURED_PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06}>
              <FeaturedCard project={project} index={index} />
            </Reveal>
          ))}
        </div>

        <div className={styles.sectionLabelRow}>
          <h3 className={styles.sectionLabel}>Selected engineering projects</h3>
          <span className={styles.sectionCount}>03</span>
        </div>

        <div className={styles.selectedGrid}>
          {SELECTED_PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index, 2) * 0.05}>
              <SelectedCard project={project} />
            </Reveal>
          ))}
        </div>

        <div className={styles.sectionLabelRow}>
          <h3 className={styles.sectionLabel}>Earlier &amp; additional engineering</h3>
          <span className={styles.sectionCount}>
            {String(ADDITIONAL_PROJECTS.length).padStart(2, "0")}
          </span>
        </div>

        <ul className={styles.archive}>
          {ADDITIONAL_PROJECTS.map((project) => (
            <li key={project.id} className={styles.archiveRow}>
              <div className={styles.archiveTitle}>
                <h4>{project.title}</h4>
                <span>{project.category}</span>
              </div>
              <p className={styles.archiveDescription}>{project.description}</p>
              <div className={styles.archiveMeta}>
                <StatusBadge status={project.status} kind={project.statusKind} />
                {project.links?.[0] ? (
                  <a
                    href={project.links[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.archiveLink}
                  >
                    {project.links[0].label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ) : (
                  <span className={styles.archiveNote}>
                    {project.tags.slice(0, 2).join(" · ")}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Projects;
