import Link from 'next/link';
import Reveal from '@/components/Reveal/Reveal';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import ServiceCard from '@/components/ServiceCard/ServiceCard';
import styles from './page.module.css';

const services = [
  {
    title: 'Wig Installation',
    iconLabel: 'WIG',
    description: 'A polished install that frames your face with clean parting and a natural finish.',
  },
  {
    title: 'Wig Making',
    iconLabel: 'MAKE',
    description: 'Custom wig construction built for comfort, durability, and styling flexibility.',
  },
  {
    title: 'Ponytails',
    iconLabel: 'PONY',
    description: 'Sleek ponytail styling with secure placement and a premium blend.',
  },
  {
    title: 'Sew-ins',
    iconLabel: 'SEW',
    description: 'Neat sewing and movement that keeps your look flattering from day to night.',
  },
  {
    title: 'Hair Wash & Treatment',
    iconLabel: 'WASH',
    description: 'Conditioning care that refreshes your hair while supporting healthy shine.',
  },
  {
    title: 'Lash Extensions',
    iconLabel: 'LASH',
    description: 'Soft volume and precise placement for a refined, camera-ready flutter.',
  },
  {
    title: 'Bridal Hair',
    iconLabel: 'BRIDE',
    description: 'Bridal styling designed to photograph beautifully and last beautifully.',
  },
  {
    title: 'Makeup',
    iconLabel: 'MAKEUP',
    description: 'Elegant glam with skin-first texture and a smooth finish.',
  },
  {
    title: 'Brow Tint',
    iconLabel: 'TINT',
    description: 'Brow tint that enhances shape while keeping the result natural.',
  },
  {
    title: 'Brow Lamination',
    iconLabel: 'LAM',
    description: 'Lifted, styled brows with a refined direction and a clean, lasting set.',
  },
  {
    title: 'Semi-Permanent Brows',
    iconLabel: 'BROW+',
    description: 'Semi-permanent definition to keep your brows looking composed every day.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="section" aria-label="Services">
        <div className="container">
          <Reveal>
            <SectionHeader
              kicker="Our Services"
              title="Luxury services crafted for real-life confidence"
              description="Choose your service and request a consultation. We confirm pricing on WhatsApp after reviewing your details."
              align="center"
            />
          </Reveal>

          <div className={styles.grid}>
            {services.map((s) => (
              <Reveal key={s.title}>
                <ServiceCard
                  title={s.title}
                  description={s.description}
                  iconLabel={s.iconLabel}
                  bookingHref={`/booking?service=${encodeURIComponent(s.title)}`}
                />
              </Reveal>
            ))}
          </div>

          <div className={styles.noteRow}>
            <Reveal>
              <div className={`card ${styles.note}`}>
                <div className={styles.noteTitle}>Pricing is confirmed on WhatsApp</div>
                <p className={styles.noteText}>
                  Each fit and finish is personal. Once you share your preferred time and notes, we
                  confirm availability and pricing directly on WhatsApp.
                </p>
                <Link className="btn btnOutline" href="/booking">
                  Request a slot
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

