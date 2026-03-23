import Reveal from '@/components/Reveal/Reveal';
import BookingForm from '@/components/BookingForm/BookingForm';
import styles from './page.module.css';

export default function BookingPage({
  searchParams,
}: {
  searchParams?: { service?: string | string[] };
}) {
  const raw = searchParams?.service;
  const defaultService = Array.isArray(raw) ? raw[0] : raw;

  return (
    <section className="section" aria-label="Booking">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <Reveal>
            <div className="kicker">Booking</div>
          </Reveal>
          <Reveal>
            <h1 className={styles.title}>Secure Your Slot Now</h1>
          </Reveal>
          <Reveal>
            <p className={styles.lead}>
              Full-service luxury beauty and hair appointments. Select your
              service, preferred date and time, and whether you want walk-in or
              home service.
            </p>
          </Reveal>
          <Reveal>
            <div className={`card ${styles.infoCard}`}>
              <div className={styles.infoTitle}>Limited slots this week</div>
              <p className={styles.infoText}>
                Request your appointment early to secure your preferred time.
                For now, prices are confirmed on WhatsApp after we review your
                request.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className={styles.hours}>
              <div className={styles.hoursRow}>
                <div className={styles.hoursKey}>Hours</div>
                <div className={styles.hoursVal}>Mon - Sat: 9:00 AM - 7:00 PM</div>
              </div>
              <div className={styles.hoursRow}>
                <div className={styles.hoursKey}>Location</div>
                <div className={styles.hoursVal}>Mallam Station</div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className={styles.formWrap}>
          <Reveal>
            <BookingForm defaultService={defaultService} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

