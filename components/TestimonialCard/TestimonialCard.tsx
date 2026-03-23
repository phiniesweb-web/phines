import styles from './TestimonialCard.module.css';

function Star({ filled }: { filled: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2l3.2 6.5 7.2 1.1-5.2 5.1 1.2 7.2L12 18.8 5.6 21.9l1.2-7.2L1.6 9.6l7.2-1.1L12 2z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Stars({ rating = 5 }: { rating?: number }) {
  const rounded = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div className={styles.stars} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={styles.star}>
          <Star filled={i < rounded} />
        </span>
      ))}
    </div>
  );
}

export default function TestimonialCard({
  quote,
  author,
  rating = 5,
}: {
  quote: string;
  author: string;
  rating?: number;
}) {
  return (
    <article className={`card ${styles.card}`} aria-label={`Review by ${author}`}>
      <Stars rating={rating} />
      <p className={styles.quote}>&quot;{quote}&quot;</p>
      <p className={styles.author}>- {author}</p>
    </article>
  );
}

