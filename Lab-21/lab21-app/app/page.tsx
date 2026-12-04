import Link from "next/link";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <section className={styles.hero}>
      <h1>Lab 21: CSS &amp; Templates in Next.js</h1>
      <p>Static pages styled with globals.css + CSS Modules, plus 3 templates.</p>
      <div className={styles.grid}>
        <Link href="/template-1" className={styles.btn}>
          Portfolio Template
        </Link>
        <Link href="/template-2" className={styles.btn}>
          Pricing Template
        </Link>
        <Link href="/template-3" className={styles.btn}>
          Blog Template
        </Link>
      </div>
    </section>
  );
}
