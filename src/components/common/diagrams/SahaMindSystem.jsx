import PropTypes from "prop-types";
import styles from "./DiagramStyles.module.css";

/* Saha Mind 4-Agent Coordinated Pipeline Architecture
   Visualizes the specialized LLM agent orchestration, latency budgets,
   and clinician-in-the-loop oversight from the Master's dissertation. */

function AgentCard({ x, y, w, h, step, name, model, latency, role, variant = "default" }) {
  const isAccent = variant === "accent";
  const cardClass = isAccent ? styles.boxAccent : styles.box;

  return (
    <g className={styles.interactiveBox}>
      <rect x={x} y={y} width={w} height={h} rx="8" className={cardClass} />
      {/* Step tag */}
      <rect
        x={x + 10}
        y={y + 10}
        width={56}
        height={18}
        rx="3"
        className={styles.agentTagBox}
      />
      <text x={x + 38} y={y + 22} textAnchor="middle" className={styles.agentTagText}>
        {step}
      </text>

      {/* Latency budget */}
      <text x={x + w - 12} y={y + 22} textAnchor="end" className={styles.latencyText}>
        {latency}
      </text>

      {/* Agent name */}
      <text x={x + 12} y={y + 44} className={styles.boxTitle}>
        {name}
      </text>

      {/* Model info */}
      <text x={x + 12} y={y + 60} className={styles.modelText}>
        {model}
      </text>

      {/* Role explanation */}
      <text x={x + 12} y={y + 78} className={styles.boxSub}>
        {role}
      </text>
    </g>
  );
}

AgentCard.propTypes = {
  x: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  w: PropTypes.number.isRequired,
  h: PropTypes.number.isRequired,
  step: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  model: PropTypes.string.isRequired,
  latency: PropTypes.string.isRequired,
  role: PropTypes.string.isRequired,
  variant: PropTypes.string,
};

function SahaMindSystem() {
  return (
    <svg
      viewBox="0 0 860 480"
      role="img"
      aria-labelledby="saha-pipeline-title saha-pipeline-desc"
      className={styles.svg}
    >
      <title id="saha-pipeline-title">Saha Mind 4-Agent Coordinated AI Pipeline</title>
      <desc id="saha-pipeline-desc">
        A coordinated multi-agent workflow showing input formatting with T5, empathic dialogue with fine-tuned LLaMA 3.2 and FAISS RAG, sentiment trajectory analysis with DistilBERT, and clinical report generation with quantized Mistral 7B.
      </desc>

      <defs>
        <marker
          id="saha-arrow"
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

      {/* Clients & Interfaces Header */}
      <text x={30} y={24} className={styles.layerLabel}>
        Interface Tier &amp; Human-in-the-Loop
      </text>

      {/* Patient Input Client */}
      <g>
        <rect x={30} y={34} width={240} height={50} rx="6" className={styles.box} />
        <text x={42} y={54} className={styles.boxTitle}>
          Patient Mobile App
        </text>
        <text x={42} y={70} className={styles.boxSub}>
          React Native · Query &amp; Mood Tracking
        </text>
      </g>

      {/* Clinician Dashboard */}
      <g>
        <rect x={590} y={34} width={240} height={50} rx="6" className={styles.box} />
        <text x={602} y={54} className={styles.boxTitle}>
          Clinician Dashboard
        </text>
        <text x={602} y={70} className={styles.boxSub}>
          Next.js · Report Review &amp; Trajectory
        </text>
      </g>

      {/* Central Pipeline Frame */}
      <rect
        x={30}
        y={110}
        width={800}
        height={265}
        rx="8"
        className={styles.containerBox}
      />
      <text x={45} y={130} className={styles.containerHeader}>
        Orchestrated Multi-Agent Pipeline (FastAPI / LangChain)
      </text>

      {/* Agent 1: Formatting */}
      <AgentCard
        x={45}
        y={145}
        w={360}
        h={90}
        step="AGENT 01"
        name="Prompt Formatting Agent"
        model="vennify/t5-base-grammar-correction"
        latency="< 0.2s"
        role="Normalizes noisy colloquial queries & injects safety constraints"
      />

      {/* Flow arrow 1 -> 2 */}
      <line
        x1={405}
        y1={190}
        x2={440}
        y2={190}
        className={styles.arrow}
        markerEnd="url(#saha-arrow)"
      />

      {/* Agent 2: Jarvis (Conversational + RAG) */}
      <AgentCard
        x={445}
        y={145}
        w={370}
        h={90}
        step="AGENT 02"
        name="Therapeutic Agent 'Jarvis'"
        model="LLaMA 3.2 Instruct + LoRA PEFT"
        latency="< 2.0s"
        role="Empathic dialogue grounded via FAISS + 384-dim MiniLM RAG"
        variant="accent"
      />

      {/* Flow arrow from Client to Agent 1 */}
      <line
        x1={150}
        y1={84}
        x2={150}
        y2={145}
        className={styles.arrow}
        markerEnd="url(#saha-arrow)"
      />

      {/* Flow arrow from Agent 2 back to Patient */}
      <path
        d="M 630 145 L 630 104 L 210 104 L 210 84"
        fill="none"
        className={styles.arrowDashed}
        markerEnd="url(#saha-arrow)"
      />
      <text x={380} y={100} textAnchor="middle" className={styles.arrowLabel}>
        Instant Empathic Response (&lt;2s)
      </text>

      {/* Flow arrows 2 -> 3 and 2 -> 4 */}
      <line
        x1={225}
        y1={235}
        x2={225}
        y2={265}
        className={styles.arrow}
        markerEnd="url(#saha-arrow)"
      />
      <line
        x1={630}
        y1={235}
        x2={630}
        y2={265}
        className={styles.arrow}
        markerEnd="url(#saha-arrow)"
      />

      {/* Agent 3: Sentiment Analysis */}
      <AgentCard
        x={45}
        y={265}
        w={360}
        h={92}
        step="AGENT 03"
        name="Sentiment Analysis Agent"
        model="Fine-tuned DistilBERT"
        latency="< 3.0s"
        role="Tracks multi-turn emotional valence & detects distress markers"
        variant="accent"
      />

      {/* Agent 4: Medical Report Generator */}
      <AgentCard
        x={445}
        y={265}
        w={370}
        h={92}
        step="AGENT 04"
        name="Medical Report Generation Agent"
        model="Quantized Mistral 7B (GGUF / 4-bit)"
        latency="< 12.0s"
        role="Synthesizes transcripts & sentiment into DSM-aligned summaries"
      />

      {/* Flow from Agent 4 to Clinician Dashboard */}
      <path
        d="M 815 311 L 840 311 L 840 59 L 830 59"
        fill="none"
        className={styles.arrow}
        markerEnd="url(#saha-arrow)"
      />

      {/* Bottom Infrastructure */}
      <g>
        <rect
          x={30}
          y={395}
          width={800}
          height={60}
          rx="6"
          className={styles.boxMuted}
        />
        <text x={45} y={420} className={styles.boxTitle}>
          Persistence &amp; Real-time Synchronization Tier
        </text>
        <text x={45} y={440} className={styles.boxSub}>
          Supabase (PostgreSQL &amp; Real-time Sync) · Row-Level Security · Google Colab GPU Runtimes via Pyngrok Tunnels
        </text>
      </g>
    </svg>
  );
}

export default SahaMindSystem;
