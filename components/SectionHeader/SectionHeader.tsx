import styles from './SectionHeader.module.css';

export default function SectionHeader({
  kicker,
  title,
  description,
  align = 'left',
}: {
  kicker: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={`${styles.wrap} ${align === 'center' ? styles.center : ''}`}>
      <div className="kicker">{kicker}</div>
      <h2 className={styles.title}>{title}</h2>
      {description ? <p className={styles.desc}>{description}</p> : null}
    </div>
  );
}

