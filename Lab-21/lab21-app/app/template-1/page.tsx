import styles from "./template1.module.css";

export default function TemplateOne() {
  return (
    <div>
      <header className={styles.banner}>
        <h1>Template 1: Developer Portfolio</h1>
        <p>Hi, I am a Backend &amp; Next.js Developer.</p>
      </header>
      <div className={styles.cards}>
        <article className={styles.card}>
          <h2>Project One</h2>
          <p>REST API built with Node.js and Express.</p>
        </article>
        <article className={styles.card}>
          <h2>Project Two</h2>
          <p>Full-stack dashboard using Next.js.</p>
        </article>
      </div>
    </div>
  );
}
