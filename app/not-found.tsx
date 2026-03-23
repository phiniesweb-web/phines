import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <section className="section" aria-label="Page not found">
      <div className={`container ${styles.wrap}`}>
        <div className={styles.card}>
          <div className={styles.kicker}>Not Found</div>
          <h1 className={styles.title}>This page does not exist</h1>
          <p className={styles.text}>
            The page you are looking for may have moved or is temporarily
            unavailable.
          </p>
          <Link className="btn btnPrimary" href="/">
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}

