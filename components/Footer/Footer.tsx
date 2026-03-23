import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} aria-label="Footer">
      <div className={`container ${styles.wrap}`}>
        <div className={styles.col}>
          <div className={styles.brand}>PHINIES BEAUTY AND HAIR</div>
          <div className={styles.muted}>Luxury Hair &amp; Beauty - Mallam Station</div>
        </div>

        <div className={styles.col}>
          <div className={styles.title}>Quick Links</div>
          <Link href="/services" className={styles.link}>
            Services
          </Link>
          <Link href="/products" className={styles.link}>
            Products
          </Link>
          <Link href="/reviews" className={styles.link}>
            Reviews
          </Link>
          <Link href="/booking" className={styles.link}>
            Booking
          </Link>
          <Link href="/contact" className={styles.link}>
            Contact
          </Link>
        </div>

        <div className={styles.col}>
          <div className={styles.title}>Contact</div>
          <a className={styles.link} href="tel:+233546862331">
            +233 546862331
          </a>
          <a className={styles.link} href="mailto:phiniesempire@gmail.com">
            phiniesempire@gmail.com
          </a>
          <div className={styles.muted}>Mallam Station</div>
        </div>

        <div className={styles.col}>
          <div className={styles.title}>Social</div>
          <a
            className={styles.link}
            href="https://instagram.com/phiniesbeautyandhair"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram: @phiniesbeautyandhair
          </a>
          <a
            className={styles.link}
            href="https://tiktok.com/@phiniesbeautyandhair"
            target="_blank"
            rel="noopener noreferrer"
          >
            TikTok: @phiniesbeautyandhair
          </a>
          <a
            className={styles.link}
            href="https://snapchat.com/add/phinies1.0"
            target="_blank"
            rel="noopener noreferrer"
          >
            Snapchat: @phinies1.0
          </a>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <div>
          (c) {year} PHINIES BEAUTY AND HAIR
        </div>
        <div className={styles.muted}>Gold - Black - White luxury experience</div>
      </div>
    </footer>
  );
}

