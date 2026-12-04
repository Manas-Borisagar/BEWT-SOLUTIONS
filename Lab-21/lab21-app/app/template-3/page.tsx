import styles from "./template3.module.css";

export default function TemplateThree() {
  return (
    <div>
      <h1>Template 3: Tech Blog</h1>
      <article className={styles.post}>
        <h2>Getting Started with Next.js App Router</h2>
        <p className={styles.meta}>By Maanas • 5 min read</p>
        <p>Folders inside app/ automatically become routes in Next.js.</p>
      </article>
      <article className={styles.post}>
        <h2>Why CSS Modules Keep Styles Clean</h2>
        <p className={styles.meta}>By Asha • 3 min read</p>
        <p>CSS Modules scope class names locally to each component.</p>
      </article>
    </div>
  );
}
