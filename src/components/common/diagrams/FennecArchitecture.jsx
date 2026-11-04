import PropTypes from "prop-types";
import styles from "./DiagramStyles.module.css";

/* High-Level Conceptual Service Architecture for Fennec Booking.
   Presents standard industry-level service layering without exposing
   proprietary infrastructure, private configurations, or internal setups. */

function Box({ x, y, w, h, title, subtitle, badge, variant = "default" }) {
  const cx = x + w / 2;
  const boxClass =
    variant === "accent"
      ? styles.boxAccent
      : variant === "highlight"
        ? styles.boxHighlight
        : variant === "muted"
          ? styles.boxMuted
          : styles.box;

  return (
    <g className={styles.interactiveBox}>
      <rect x={x} y={y} width={w} height={h} rx="8" className={boxClass} />
      {badge && (
        <text
          x={x + 12}
          y={y + 16}
          className={styles.boxBadge}
        >
          {badge}
        </text>
      )}
      <text
        x={badge ? cx + 18 : cx}
        y={y + (subtitle ? 24 : h / 2 + 5)}
        textAnchor="middle"
        className={styles.boxTitle}
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={cx}
          y={y + 42}
          textAnchor="middle"
          className={styles.boxSub}
        >
          {subtitle}
        </text>
      )}
    </g>
  );
}

Box.propTypes = {
  x: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  w: PropTypes.number.isRequired,
  h: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  badge: PropTypes.string,
  variant: PropTypes.oneOf(["default", "accent", "highlight", "muted"]),
};

function ArrowLine({ x1, y1, x2, y2, label, dashed = false }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        className={dashed ? styles.arrowDashed : styles.arrow}
        markerEnd="url(#fennec-concept-arrow)"
      />
      {label && (
        <text
          x={mx + 6}
          y={my - 4}
          className={styles.arrowLabel}
        >
          {label}
        </text>
      )}
    </g>
  );
}

ArrowLine.propTypes = {
  x1: PropTypes.number.isRequired,
  y1: PropTypes.number.isRequired,
  x2: PropTypes.number.isRequired,
  y2: PropTypes.number.isRequired,
  label: PropTypes.string,
  dashed: PropTypes.bool,
};

function FennecArchitecture() {
  return (
    <svg
      viewBox="0 0 860 500"
      role="img"
      aria-labelledby="fennec-concept-title fennec-concept-desc"
      className={styles.svg}
    >
      <title id="fennec-concept-title">
        Fennec Booking Conceptual Platform Architecture
      </title>
      <desc id="fennec-concept-desc">
        Conceptual service-oriented architecture showing web and mobile clients connected to a Node.js and NestJS backend API, coordinating business logic, multi-payment gateways, and third-party travel supplier integrations.
      </desc>

      <defs>
        <marker
          id="fennec-concept-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 9 5 L 0 9 z" className={styles.arrowHead} />
        </marker>
      </defs>

      {/* Layer 1: Client Applications */}
      <text x={30} y={28} className={styles.layerLabel}>
        Client Tier (Web &amp; Mobile)
      </text>

      <Box
        x={30}
        y={40}
        w={385}
        h={56}
        title="Web Client Application"
        subtitle="Customer portal &amp; search exploration"
        badge="WEB"
      />
      <Box
        x={445}
        y={40}
        w={385}
        h={56}
        title="Mobile Client Application"
        subtitle="iOS &amp; Android booking experience"
        badge="MOBILE"
      />

      <ArrowLine x1={222} y1={96} x2={222} y2={126} label="HTTPS / REST" />
      <ArrowLine x1={637} y1={96} x2={637} y2={126} label="Secure Session API" />

      {/* Layer 2: Core Platform API (Node.js & NestJS) */}
      <Box
        x={30}
        y={126}
        w={800}
        h={58}
        variant="accent"
        title="Backend API Layer (Node.js &amp; NestJS)"
        subtitle="Authentication Guards · Request Validation · Rate Limiting · Route Orchestration"
      />

      <ArrowLine x1={430} y1={184} x2={430} y2={214} label="Validated Context" />

      {/* Layer 3: Core Application & Workflow Services */}
      <g>
        <rect
          x={30}
          y={214}
          width={800}
          height={68}
          rx="8"
          className={styles.containerBox}
        />
        <text x={45} y={235} className={styles.containerHeader}>
          Core Application &amp; Workflow Services
        </text>
        <Box
          x={45}
          y={242}
          w={235}
          h={32}
          title="Search &amp; Pricing Engine"
          subtitle=""
          variant="highlight"
        />
        <Box
          x={295}
          y={242}
          w={250}
          h={32}
          title="Custom Booking Workflow"
          subtitle=""
          variant="highlight"
        />
        <Box
          x={560}
          y={242}
          w={255}
          h={32}
          title="User &amp; Wallet Ledgers"
          subtitle=""
          variant="highlight"
        />
      </g>

      <ArrowLine x1={162} y1={282} x2={162} y2={314} />
      <ArrowLine x1={430} y1={282} x2={430} y2={314} />
      <ArrowLine x1={698} y1={282} x2={698} y2={314} />

      {/* Layer 4: External Integrations & Adapters */}
      <text x={30} y={308} className={styles.layerLabel}>
        External Service Integrations (Standardized Adapters)
      </text>

      <Box
        x={30}
        y={316}
        w={255}
        h={52}
        title="Third-Party Flight APIs"
        subtitle="Airline inventory &amp; quotes"
      />
      <Box
        x={302}
        y={316}
        w={255}
        h={52}
        title="Third-Party Hotel APIs"
        subtitle="Stays &amp; availability holds"
      />
      <Box
        x={575}
        y={316}
        w={255}
        h={52}
        title="Transport &amp; Travel APIs"
        subtitle="Transfers, tours &amp; travel services"
      />

      <ArrowLine x1={157} y1={368} x2={157} y2={406} />
      <ArrowLine x1={430} y1={368} x2={430} y2={406} />
      <ArrowLine x1={702} y1={368} x2={702} y2={406} />

      {/* Layer 5: Multi-Payment & Workflow Fulfillment */}
      <Box
        x={30}
        y={406}
        w={255}
        h={52}
        variant="muted"
        title="Multi-Payment Gateways"
        subtitle="Card &amp; digital payment processing"
      />
      <Box
        x={302}
        y={406}
        w={255}
        h={52}
        variant="muted"
        title="Data Persistence &amp; Caching"
        subtitle="Relational data store &amp; fast caching"
      />
      <Box
        x={575}
        y={406}
        w={255}
        h={52}
        variant="muted"
        title="Async Task Fulfillment"
        subtitle="Order completion &amp; notifications"
      />

      <text x={430} y={485} textAnchor="middle" className={styles.caption}>
        Conceptual representation of multi-provider travel architecture and workflow design.
      </text>
    </svg>
  );
}

export default FennecArchitecture;
