import Link from 'next/link';
import Reveal from '@/components/Reveal/Reveal';
import styles from './page.module.css';

export default function ContactPage() {
  return (
    <section className="section" aria-label="Contact">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <Reveal>
            <div className="kicker">Contact</div>
          </Reveal>
          <Reveal>
            <h1 className={styles.title}>Let's Make Your Beauty Vision Real</h1>
          </Reveal>
          <Reveal>
            <p className={styles.text}>
              Book a luxury appointment at Mallam Station or choose home service.
              For pricing and availability, we confirm on WhatsApp.
            </p>
          </Reveal>

          <Reveal>
            <div className={`card ${styles.contactCard}`}>
              <div className={styles.contactRow}>
                <div className={styles.contactKey}>Phone</div>
                <a className={styles.contactLink} href="tel:+233546862331">
                  +233 546862331
                </a>
              </div>
              <div className={styles.contactRow}>
                <div className={styles.contactKey}>Email</div>
                <a className={styles.contactLink} href="mailto:phiniesempire@gmail.com">
                  phiniesempire@gmail.com
                </a>
              </div>
              <div className={styles.contactRow}>
                <div className={styles.contactKey}>Location</div>
                <div className={styles.contactVal}>Mallam Station</div>
              </div>
              <div className={styles.contactRow}>
                <div className={styles.contactKey}>Hours</div>
                <div className={styles.contactVal}>Mon - Sat: 9:00 AM - 7:00 PM</div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className={styles.actions}>
              <Link className="btn btnPrimary" href="/booking">
                Book on WhatsApp
              </Link>
              <Link className="btn btnOutline" href="/services">
                Browse Services
              </Link>
            </div>
          </Reveal>
        </div>

        <div className={styles.map}>
          <Reveal>
            <div className={styles.mapFrame}>
              <iframe
                title="PHINIES BEAUTY AND HAIR location map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Mallam%20Station&output=embed"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

