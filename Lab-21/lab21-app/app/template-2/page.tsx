import styles from "./template2.module.css";

export default function TemplateTwo() {
  return (
    <div>
      <h1>Template 2: Pricing Plans</h1>
      <div className={styles.pricingRow}>
        <div className={styles.plan}>
          <h2>Basic</h2>
          <p className={styles.price}>$9 / mo</p>
          <p>1 Project</p>
        </div>
        <div className={`${styles.plan} ${styles.featured}`}>
          <h2>Pro</h2>
          <p className={styles.price}>$29 / mo</p>
          <p>Unlimited Projects</p>
        </div>
        <div className={styles.plan}>
          <h2>Team</h2>
          <p className={styles.price}>$79 / mo</p>
          <p>Priority Support</p>
        </div>
      </div>
    </div>
  );
}
