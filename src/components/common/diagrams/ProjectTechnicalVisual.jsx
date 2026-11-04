import PropTypes from "prop-types";
import styles from "./DiagramStyles.module.css";

/* Technical Engineering Visualizations for Selected Projects
   Replaces AI-generated / decorative project cover images with real engineering schematics. */

function MedicareVisual() {
  return (
    <div className={styles.techVisualCard}>
      <div className={styles.techVisualHeader}>
        <span className={styles.techVisualTag}>Fastify · Firestore · RBAC</span>
        <h4 className={styles.techVisualTitle}>Role-Based State Machine &amp; Slot Locking</h4>
      </div>

      <svg
        viewBox="0 0 540 260"
        className={styles.techSvg}
        role="img"
        aria-label="Medi-Care Role-Based Architecture and Slot Locking State Machine"
      >
        <defs>
          <marker
            id="mc-arrow"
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

        {/* 3 User Roles */}
        <g>
          <rect x={20} y={20} width={150} height={42} rx="6" className={styles.box} />
          <text x={95} y={45} textAnchor="middle" className={styles.boxTitle}>
            Patient
          </text>
        </g>
        <g>
          <rect x={195} y={20} width={150} height={42} rx="6" className={styles.boxAccent} />
          <text x={270} y={45} textAnchor="middle" className={styles.boxTitle}>
            Doctor (Verified)
          </text>
        </g>
        <g>
          <rect x={370} y={20} width={150} height={42} rx="6" className={styles.box} />
          <text x={445} y={45} textAnchor="middle" className={styles.boxTitle}>
            Administrator
          </text>
        </g>

        {/* Arrows to Auth Guard */}
        <line x1={95} y1={62} x2={220} y2={95} className={styles.arrow} markerEnd="url(#mc-arrow)" />
        <line x1={270} y1={62} x2={270} y2={95} className={styles.arrow} markerEnd="url(#mc-arrow)" />
        <line x1={445} y1={62} x2={320} y2={95} className={styles.arrow} markerEnd="url(#mc-arrow)" />

        {/* Firebase Auth & RBAC Middleware */}
        <rect x={100} y={95} width={340} height={40} rx="6" className={styles.containerBox} />
        <text x={270} y={120} textAnchor="middle" className={styles.boxTitle}>
          Firebase Auth Guard &amp; Custom Claims
        </text>

        {/* Booking State Machine */}
        <line x1={270} y1={135} x2={270} y2={165} className={styles.arrow} markerEnd="url(#mc-arrow)" />

        <g>
          <rect x={20} y={165} width={150} height={50} rx="6" className={styles.box} />
          <text x={95} y={187} textAnchor="middle" className={styles.boxTitle}>
            Slot Lock (Hold)
          </text>
          <text x={95} y={203} textAnchor="middle" className={styles.boxSub}>
            5-min TTL window
          </text>
        </g>

        <line x1={170} y1={190} x2={195} y2={190} className={styles.arrow} markerEnd="url(#mc-arrow)" />

        <g>
          <rect x={195} y={165} width={150} height={50} rx="6" className={styles.boxAccent} />
          <text x={270} y={187} textAnchor="middle" className={styles.boxTitle}>
            Atomic Commit
          </text>
          <text x={270} y={203} textAnchor="middle" className={styles.boxSub}>
            Firestore Transaction
          </text>
        </g>

        <line x1={345} y1={190} x2={370} y2={190} className={styles.arrow} markerEnd="url(#mc-arrow)" />

        <g>
          <rect x={370} y={165} width={150} height={50} rx="6" className={styles.box} />
          <text x={445} y={187} textAnchor="middle" className={styles.boxTitle}>
            Confirmed Booking
          </text>
          <text x={445} y={203} textAnchor="middle" className={styles.boxSub}>
            Notification emitted
          </text>
        </g>

        <text x={270} y={242} textAnchor="middle" className={styles.caption}>
          Zero double-booking guarantee via transactional locks in Firestore
        </text>
      </svg>
    </div>
  );
}

function MaksebVisual() {
  return (
    <div className={styles.techVisualCard}>
      <div className={styles.techVisualHeader}>
        <span className={styles.techVisualTag}>NestJS · Prisma · Multi-Tenancy</span>
        <h4 className={styles.techVisualTitle}>Subdomain Routing &amp; Tenant Data Isolation</h4>
      </div>

      <svg
        viewBox="0 0 540 260"
        className={styles.techSvg}
        role="img"
        aria-label="Makseb Multi-Tenant Architecture"
      >
        <defs>
          <marker
            id="mk-arrow"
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

        {/* Incoming Subdomains */}
        <g>
          <rect x={20} y={20} width={230} height={42} rx="6" className={styles.box} />
          <text x={135} y={45} textAnchor="middle" className={styles.boxTitle}>
            agency1.makseb.dz
          </text>
        </g>
        <g>
          <rect x={290} y={20} width={230} height={42} rx="6" className={styles.box} />
          <text x={405} y={45} textAnchor="middle" className={styles.boxTitle}>
            agency2.makseb.dz
          </text>
        </g>

        {/* Resolver & Guard */}
        <line x1={135} y1={62} x2={220} y2={95} className={styles.arrow} markerEnd="url(#mk-arrow)" />
        <line x1={405} y1={62} x2={320} y2={95} className={styles.arrow} markerEnd="url(#mk-arrow)" />

        <rect x={80} y={95} width={380} height={44} rx="6" className={styles.boxAccent} />
        <text x={270} y={118} textAnchor="middle" className={styles.boxTitle}>
          Subdomain Tenant Resolver &amp; NestJS Guard
        </text>
        <text x={270} y={132} textAnchor="middle" className={styles.boxSub}>
          Extracts tenantId · Injects Request Context
        </text>

        <line x1={270} y1={139} x2={270} y2={165} className={styles.arrow} markerEnd="url(#mk-arrow)" />

        {/* Prisma Multi-tenant Middleware */}
        <rect x={120} y={165} width={300} height={36} rx="6" className={styles.containerBox} />
        <text x={270} y={188} textAnchor="middle" className={styles.boxTitle}>
          Prisma Tenant Isolation Middleware
        </text>

        <line x1={200} y1={201} x2={140} y2={220} className={styles.arrow} markerEnd="url(#mk-arrow)" />
        <line x1={340} y1={201} x2={400} y2={220} className={styles.arrow} markerEnd="url(#mk-arrow)" />

        {/* Isolated DB Schemas */}
        <g>
          <rect x={40} y={220} width={200} height={32} rx="4" className={styles.boxMuted} />
          <text x={140} y={241} textAnchor="middle" className={styles.boxSub}>
            Tenant Schema: Agency_01
          </text>
        </g>
        <g>
          <rect x={300} y={220} width={200} height={32} rx="4" className={styles.boxMuted} />
          <text x={400} y={241} textAnchor="middle" className={styles.boxSub}>
            Tenant Schema: Agency_02
          </text>
        </g>
      </svg>
    </div>
  );
}

function FmdVisual() {
  return (
    <div className={styles.techVisualCard}>
      <div className={styles.techVisualHeader}>
        <span className={styles.techVisualTag}>Darija UX · COD · Logistics</span>
        <h4 className={styles.techVisualTitle}>Cash-on-Delivery Funnel &amp; 80 Pickup Network</h4>
      </div>

      <svg
        viewBox="0 0 540 260"
        className={styles.techSvg}
        role="img"
        aria-label="FMD Store Darija COD Funnel and Pickup Network Logistics"
      >
        <defs>
          <marker
            id="fmd-arrow"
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

        {/* Funnel Steps */}
        <g>
          <rect x={20} y={25} width={140} height={50} rx="6" className={styles.box} />
          <text x={90} y={47} textAnchor="middle" className={styles.boxTitle}>
            Darija UX Catalog
          </text>
          <text x={90} y={63} textAnchor="middle" className={styles.boxSub}>
            Bundle Offer Builder
          </text>
        </g>

        <line x1={160} y1={50} x2={195} y2={50} className={styles.arrow} markerEnd="url(#fmd-arrow)" />

        <g>
          <rect x={195} y={25} width={150} height={50} rx="6" className={styles.boxAccent} />
          <text x={270} y={47} textAnchor="middle" className={styles.boxTitle}>
            1-Click COD Checkout
          </text>
          <text x={270} y={63} textAnchor="middle" className={styles.boxSub}>
            No upfront card required
          </text>
        </g>

        <line x1={345} y1={50} x2={380} y2={50} className={styles.arrow} markerEnd="url(#fmd-arrow)" />

        <g>
          <rect x={380} y={25} width={140} height={50} rx="6" className={styles.box} />
          <text x={450} y={47} textAnchor="middle" className={styles.boxTitle}>
            WhatsApp Dispatch
          </text>
          <text x={450} y={63} textAnchor="middle" className={styles.boxSub}>
            Instant order payload
          </text>
        </g>

        {/* Logistics Routing */}
        <line x1={270} y1={75} x2={270} y2={115} className={styles.arrow} markerEnd="url(#fmd-arrow)" />

        <rect x={80} y={115} width={380} height={56} rx="6" className={styles.containerBox} />
        <text x={270} y={138} textAnchor="middle" className={styles.boxTitle}>
          80-Hub Regional Pickup Router
        </text>
        <text x={270} y={156} textAnchor="middle" className={styles.boxSub}>
          Automatic Wilaya selection &amp; localized stop identification
        </text>

        {/* Distribution Result */}
        <line x1={270} y1={171} x2={270} y2={195} className={styles.arrow} markerEnd="url(#fmd-arrow)" />

        <rect x={110} y={195} width={320} height={40} rx="6" className={styles.boxMuted} />
        <text x={270} y={218} textAnchor="middle" className={styles.boxTitle}>
          Fulfilled: Local Pickup &amp; Cash Collection
        </text>
      </svg>
    </div>
  );
}

export default function ProjectTechnicalVisual({ type }) {
  if (type === "medicare") {
    return <MedicareVisual />;
  }
  if (type === "makseb") {
    return <MaksebVisual />;
  }
  if (type === "fmd") {
    return <FmdVisual />;
  }
  return null;
}

ProjectTechnicalVisual.propTypes = {
  type: PropTypes.oneOf(["medicare", "makseb", "fmd"]).isRequired,
};
