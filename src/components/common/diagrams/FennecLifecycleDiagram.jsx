import styles from "./DiagramStyles.module.css";

/* High-level conceptual diagram of a custom user booking workflow system,
   illustrating the standard 5-step transactional lifecycle from search to fulfillment. */

export default function FennecLifecycleDiagram() {
  const steps = [
    {
      num: "01",
      title: "Search & Select",
      desc: "Aggregated query across third-party flight, hotel, and travel service providers",
      tag: "Client & Search",
    },
    {
      num: "02",
      title: "Price Verification",
      desc: "Server-side price verification and temporary reservation hold",
      tag: "Pricing Engine",
    },
    {
      num: "03",
      title: "Payment Checkout",
      desc: "Secure checkout handoff supporting multi-payment card and digital gateways",
      tag: "Payment Layer",
    },
    {
      num: "04",
      title: "Order Confirmation",
      desc: "Payment validation, wallet balance updates, and atomic order status commit",
      tag: "Workflow Engine",
    },
    {
      num: "05",
      title: "Fulfillment & Notify",
      desc: "Asynchronous provider ticket confirmation and automated customer notifications",
      tag: "Fulfillment",
    },
  ];

  return (
    <div className={styles.lifecycleWrapper}>
      <div className={styles.lifecycleHeader}>
        <span className={styles.lifecycleKicker}>Custom User Workflow System Design</span>
        <h4 className={styles.lifecycleTitle}>Multi-Step Booking &amp; Payment Lifecycle</h4>
      </div>
      <ol className={styles.lifecycleSteps}>
        {steps.map((step, idx) => (
          <li key={step.num} className={styles.lifecycleStep}>
            <div className={styles.stepIndicator}>
              <span className={styles.stepNum}>{step.num}</span>
              {idx < steps.length - 1 && <span className={styles.stepConnector} aria-hidden="true" />}
            </div>
            <div className={styles.stepContent}>
              <span className={styles.stepTag}>{step.tag}</span>
              <h5 className={styles.stepName}>{step.title}</h5>
              <p className={styles.stepDesc}>{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className={styles.lifecycleFooter}>
        <span className={styles.lifecycleNote}>
          Conceptual overview of transactional consistency and asynchronous task handling in production.
        </span>
      </div>
    </div>
  );
}
