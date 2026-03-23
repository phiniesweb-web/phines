import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal/Reveal';
import LimitedSlotsBadge from '@/components/LimitedSlotsBadge/LimitedSlotsBadge';
import styles from './Hero.module.css';

function SparkIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2l1.2 6.2L19.4 10l-6.2 1.8L12 18l-1.2-6.2L4.6 10l6.2-1.8L12 2z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 14.5l.6 3.1 2.4.7-2.4.7-.6 3.1-.6-3.1-2.4-.7 2.4-.7.6-3.1z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        opacity="0.9"
      />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 21s7-4.6 7-11a7 7 0 10-14 0c0 6.4 7 11 7 11z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 10.3a2.3 2.3 0 100-4.6 2.3 2.3 0 000 4.6z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function SwapIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 7h10l-2.2-2.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 17H7l2.2 2.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 7l2.2 2.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M17 17l-2.2-2.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Hero">
      <div className={styles.bg} aria-hidden="true">
        <Image
          src="https://picsum.photos/seed/phinies-hero/1800/1100"
          alt="Luxury beauty studio ambience"
          fill
          priority
          sizes="(max-width: 760px) 100vw, 1200px"
          className={styles.bgImage}
        />
        <div className={styles.overlay} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <Reveal>
            <div className={styles.topline}>
              <LimitedSlotsBadge />
              <div className={styles.location}>
                <LocationIcon />
                <span>Mallam Station</span>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <h1>Luxury Hair &amp; Beauty Experience Tailored Just For You</h1>
          </Reveal>

          <Reveal>
            <p className={styles.subhead}>
              From flawless wigs to bridal glam, we bring your beauty vision to
              life with precision, taste, and care.
            </p>
          </Reveal>

          <Reveal>
            <div className={styles.actions}>
              <Link className="btn btnPrimary" href="/booking">
                WhatsApp to Book
              </Link>
              <Link className="btn btnOutline" href="/services">
                View Services
              </Link>
            </div>
          </Reveal>

          <Reveal>
            <ul className={styles.trust} aria-label="Luxury highlights">
              <li className={styles.trustItem}>
                <span className={styles.trustIcon} aria-hidden="true">
                  <SparkIcon />
                </span>
                <div>
                  <p className={styles.trustTitle}>Celebrity-level finish</p>
                  <p className={styles.trustSub}>Luxury technique and detail</p>
                </div>
              </li>
              <li className={styles.trustItem}>
                <span className={styles.trustIcon} aria-hidden="true">
                  <SwapIcon />
                </span>
                <div>
                  <p className={styles.trustTitle}>Walk-in or home service</p>
                  <p className={styles.trustSub}>We come to you</p>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

