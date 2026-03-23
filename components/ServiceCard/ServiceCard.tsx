import Link from 'next/link';
import styles from './ServiceCard.module.css';

export default function ServiceCard({
  title,
  description,
  iconLabel,
  bookingHref,
}: {
  title: string;
  description: string;
  iconLabel: string;
  bookingHref: string;
}) {
  return (
    <article className={`card ${styles.card}`} aria-label={title}>
      <div className={styles.icon} aria-hidden="true">
        {iconLabel}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.desc}>{description}</p>
      <Link className="btn btnPrimary" href={bookingHref}>
        Request consultation
      </Link>
    </article>
  );
}

