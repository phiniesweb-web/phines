import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal/Reveal';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import TestimonialCard from '@/components/TestimonialCard/TestimonialCard';
import styles from './page.module.css';

const testimonials = [
  {
    quote:
      'The attention to detail is unreal. My install looks natural from every angle.',
    author: 'Ama, Walk-in',
    rating: 5,
  },
  {
    quote:
      'Professional and warm. The result looked high-end and the experience felt effortless.',
    author: 'Esi, Home Service',
    rating: 5,
  },
  {
    quote:
      'My brows and lashes finished my look perfectly. I felt confident the whole day.',
    author: 'Naa, Mallam Station',
    rating: 5,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section" aria-label="About PHINIES">
        <div className={`container ${styles.wrap}`}>
          <div className={styles.media}>
            <Reveal>
              <Image
                src="https://picsum.photos/seed/phinies-about-2/1100/1100"
                alt="Luxury salon styling tools and an elegant hair studio"
                width={1100}
                height={1100}
                className={styles.image}
              />
            </Reveal>
          </div>

          <div className={styles.copy}>
            <Reveal>
              <SectionHeader
                kicker="About Us"
                title="A luxury hair and beauty experience with personal precision"
                description="PHINIES BEAUTY AND HAIR is built around technique, tasteful finishes, and a client-first mindset. Every appointment is crafted to look premium and feel comfortable."
              />
            </Reveal>

            <Reveal>
              <div className={styles.values}>
                <div className={styles.valueCard}>
                  <div className={styles.valueTitle}>Taste-led design</div>
                  <p className={styles.valueText}>
                    We align styling choices with your face shape, movement, and
                    everyday lifestyle.
                  </p>
                </div>
                <div className={styles.valueCard}>
                  <div className={styles.valueTitle}>Professional execution</div>
                  <p className={styles.valueText}>
                    Clean parting, secure installation, and refined finishing
                    that photographs beautifully.
                  </p>
                </div>
                <div className={styles.valueCard}>
                  <div className={styles.valueTitle}>Comfort and care</div>
                  <p className={styles.valueText}>
                    We work at a pace that protects your comfort while keeping the
                    results durable.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className={styles.actions}>
                <Link className="btn btnPrimary" href="/booking">
                  Book a Consultation
                </Link>
                <Link className="btn btnOutline" href="/services">
                  See Services
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={`${styles.subtle} section`} aria-label="What you can expect">
        <div className="container">
          <Reveal>
            <SectionHeader
              kicker="What You Can Expect"
              title="A smooth experience from request to final reveal"
              description="We review your needs, confirm availability, and guide you through your appointment details on WhatsApp."
              align="center"
            />
          </Reveal>

          <div className={styles.steps}>
            {[
              {
                title: 'Request your service',
                text: 'Choose what you want and share your preferred time.',
              },
              {
                title: 'We confirm pricing',
                text: 'Because each fit is personal, we confirm details on WhatsApp.',
              },
              {
                title: 'You show up ready',
                text: 'Walk-in or home service. We deliver a refined, luxurious finish.',
              },
            ].map((step) => (
              <Reveal key={step.title}>
                <article className={`card ${styles.stepCard}`} aria-label={step.title}>
                  <div className={styles.stepTitle}>{step.title}</div>
                  <p className={styles.stepText}>{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-label="Client reviews">
        <div className="container">
          <Reveal>
            <SectionHeader
              kicker="Reviews"
              title="Clients remember the finish"
              description="These are the kinds of comments we love to hear after every appointment."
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
    </>
  );
}

