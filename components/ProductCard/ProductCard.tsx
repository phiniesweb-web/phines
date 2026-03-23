import Image from 'next/image';
import styles from './ProductCard.module.css';

export default function ProductCard({
  title,
  description,
  imageSrc,
  waHref,
}: {
  title: string;
  description: string;
  imageSrc: string;
  waHref: string;
}) {
  return (
    <article className={`card ${styles.card}`} aria-label={title}>
      <div className={styles.media} aria-hidden="true">
        <Image
          src={imageSrc}
          alt={`Product image for ${title}`}
          fill
          sizes="(max-width: 760px) 100vw, 600px"
          className={styles.image}
        />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{description}</p>
        <a className="btn btnPrimary" href={waHref} target="_blank" rel="noopener noreferrer">
          Order via WhatsApp
        </a>
      </div>
    </article>
  );
}

