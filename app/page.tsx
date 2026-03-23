import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal/Reveal';
import Hero from '@/components/Hero/Hero';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import ServiceCard from '@/components/ServiceCard/ServiceCard';
import AnimatedCounter from '@/components/AnimatedCounter/AnimatedCounter';
import TestimonialCard from '@/components/TestimonialCard/TestimonialCard';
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

const testimonials = [
  {
    quote:
      'The install was flawless and my hair looked expensive. Everyone asked where I got it.',
    author: 'Aisha, Mallam Station',
    rating: 5,
  },
  {
    quote:
      'Professional, punctual, and the glow after my bridal hair was unreal. The photos came out perfect.',
    author: 'Rose, Home Service',
    rating: 5,
  },
  {
    quote:
      'My brows looked amazing and the lashes completed my full glam perfectly. The finish is premium.',
    author: 'Maame, Walk-in',
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section" aria-label="About PHINIES">
        <div className={`container ${styles.aboutGrid}`}>
          <div className={styles.aboutMedia}>
            <Reveal>
              <Image
                src="https://picsum.photos/seed/phinies-about/900/900"
                alt="Hair stylist preparing a luxury beauty service"
                width={900}
                height={900}
                className={styles.aboutImage}
              />
            </Reveal>
          </div>

          <div className={styles.aboutCopy}>
            <Reveal>
              <SectionHeader
                kicker="Luxury Standards"
                title="Beauty for Modern Women, Done with Precision"
                description="PHINIES BEAUTY AND HAIR is a full-service luxury salon that brings confidence to every client with technique you can feel and results you can see."
              />
            </Reveal>

            <Reveal>
              <ul className={styles.values} aria-label="What we stand for">
                <li>Passion for beauty</li>
                <li>Client satisfaction focus</li>
                <li>Professionalism</li>
                <li>Luxury experience</li>
              </ul>
            </Reveal>

            <Reveal>
              <p className={styles.quote}>
                We care for all your beauty and hair needs with precision, taste,
                and excellence.
              </p>
            </Reveal>

            <Reveal>
              <div className={styles.aboutActions}>
                <Link className="btn btnPrimary" href="/booking">
                  Book a Consultation
                </Link>
                <Link className="btn btnOutline" href="/services">
                  Explore Services
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={`${styles.subtleSection} section`} aria-label="Service flexibility">
        <div className="container">
          <div className={styles.centerHeader}>
            <Reveal>
              <SectionHeader
                kicker="Flexibility"
                title="Walk-in or We Come to You"
                description="Choose the experience that fits your day. We deliver premium results wherever you are."
                align="center"
              />
            </Reveal>
          </div>

          <div className={styles.missionGrid}>
            <Reveal>
              <article className={`card ${styles.missionCard}`}>
                <h3 className={styles.missionTitle}>Walk-in Service</h3>
                <p className={styles.missionText}>
                  Visit us at Mallam Station and enjoy a luxury styling experience
                  with expert hands.
                </p>
                <Link className="btn btnOutline" href="/contact">
                  Visit Location
                </Link>
              </article>
            </Reveal>

            <Reveal>
              <article className={`card ${styles.missionCard}`}>
                <h3 className={styles.missionTitle}>Home Service</h3>
                <p className={styles.missionText}>
                  Need glam at home? Book your appointment and we will come to
                  you for a premium finish.
                </p>
                <Link className="btn btnOutline" href="/booking">
                  Book Home Service
                </Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Services preview">
        <div className="container">
          <Reveal>
            <SectionHeader
              kicker="Our Services"
              title="Luxury Services Tailored to Your Style"
              description="From wigs to lashes and brows, each appointment is designed to look elevated and feel effortless."
              align="center"
            />
          </Reveal>

          <div className={styles.servicesGrid}>
            {services.slice(0, 6).map((s) => (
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

          <div className={styles.servicesFooter}>
            <Reveal>
              <Link className="btn btnPrimary" href="/services">
                View All Services
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.countersSection} aria-label="Luxury proof counters">
        <div className="container">
          <div className={styles.countersGrid}>
            <Reveal>
              <div className={`card ${styles.counterCard}`}>
                <AnimatedCounter target={120} suffix="+" ariaLabel="Happy clients" />
                <p className={styles.counterLabel}>Happy Clients</p>
              </div>
            </Reveal>
            <Reveal>
              <div className={`card ${styles.counterCard}`}>
                <AnimatedCounter target={80} suffix="%" ariaLabel="Repeat bookings" />
                <p className={styles.counterLabel}>Repeat Bookings</p>
              </div>
            </Reveal>
            <Reveal>
              <div className={`card ${styles.counterCard}`}>
                <AnimatedCounter target={4.9} decimals={1} ariaLabel="Average rating" />
                <p className={styles.counterLabel}>Average Rating</p>
              </div>
            </Reveal>
            <Reveal>
              <div className={`card ${styles.counterCard}`}>
                <AnimatedCounter target={12} ariaLabel="Slots per week" />
                <p className={styles.counterLabel}>Slots per Week</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Before and after gallery">
        <div className="container">
          <Reveal>
            <SectionHeader
              kicker="Transformations"
              title="Before and After Magic"
              description="A curated set of looks that show the difference technique makes."
              align="center"
            />
          </Reveal>

          <div className={styles.galleryGrid}>
            {[
              { label: 'Before', seed: 'phinies-ba-1' },
              { label: 'After', seed: 'phinies-ba-2' },
              { label: 'Before', seed: 'phinies-ba-3' },
              { label: 'After', seed: 'phinies-ba-4' },
            ].map((item) => (
              <Reveal key={item.seed}>
                <figure className={styles.baCard}>
                  <div className={styles.baLabel}>{item.label}</div>
                  <div className={styles.baMedia} aria-hidden="true">
                    <Image
                      src={`https://picsum.photos/seed/${item.seed}/900/900`}
                      alt={`${item.label} beauty transformation`}
                      fill
                      sizes="(max-width: 760px) 100vw, 460px"
                      className={styles.baImage}
                    />
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.subtleSection} section`} aria-label="Client reviews">
        <div className="container">
          <Reveal>
            <SectionHeader
              kicker="Social Proof"
              title="Clients Who Chose Luxury"
              description="Your glow is our reputation. These are the results clients keep talking about."
              align="center"
            />
          </Reveal>

          <div className={styles.testimonialsGrid}>
            {testimonials.map((t) => (
              <Reveal key={t.author}>
                <TestimonialCard quote={t.quote} author={t.author} rating={t.rating} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.finalCta} aria-label="Call to action">
        <div className="container">
          <div className={styles.finalGrid}>
            <Reveal>
              <div className={styles.finalCopy}>
                <div className="kicker">Ready for your next glow</div>
                <h2>Request a Luxury Consultation</h2>
                <p className={styles.finalText}>
                  Share your service, preferred time, and notes. We will review your request
                  and confirm availability on WhatsApp.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className={styles.finalActions}>
                <Link className="btn btnPrimary" href="/booking">
                  WhatsApp Booking
                </Link>
                <Link className="btn btnOutline" href="/services">
                  Browse Services
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

