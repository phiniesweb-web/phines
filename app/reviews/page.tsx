import Reveal from '@/components/Reveal/Reveal';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import TestimonialCard from '@/components/TestimonialCard/TestimonialCard';
import styles from './page.module.css';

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
      'My brows look amazing and the lash extensions completed my full glam. The finish is premium.',
    author: 'Maame, Walk-in',
    rating: 5,
  },
  {
    quote:
      'Clean work, careful styling, and a result that lasts. I love how natural everything looks.',
    author: 'Serwaa, Mallam Station',
    rating: 5,
  },
  {
    quote:
      'The experience felt luxury from start to finish. I was comfortable the whole time and the result delivered.',
    author: 'Afia, Home Service',
    rating: 5,
  },
  {
    quote:
      'My brows and lashes made my makeup come alive. I would recommend PHINIES to anyone seeking quality.',
    author: 'Yaa, Walk-in',
    rating: 5,
  },
];

export default function ReviewsPage() {
  return (
    <section className="section" aria-label="Reviews">
      <div className="container">
        <Reveal>
          <SectionHeader
            kicker="Reviews"
            title="Real clients, premium results"
            description="A collection of feedback from clients who booked for wigs, installs, lashes, brows, and bridal glam."
            align="center"
          />
        </Reveal>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <Reveal key={t.author}>
              <TestimonialCard quote={t.quote} author={t.author} rating={t.rating} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

