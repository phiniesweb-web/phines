import Reveal from '@/components/Reveal/Reveal';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import ProductCard from '@/components/ProductCard/ProductCard';
import styles from './page.module.css';

const WHATSAPP_NUMBER = '233546862331';
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

function buildOrderHref(product: string) {
  const message = [
    'Hi PHINIES,',
    '',
    `I'd like to order: ${product}`,
    'Please confirm price, availability, and pickup/delivery options.',
    '',
    'Name:',
    'Phone Number:',
    'Delivery Location (if applicable):',
    'Notes:',
  ].join('\n');

  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

const products = [
  {
    title: 'Premium Hair',
    description: 'Premium hair selections for a luxurious, natural-looking finish.',
    imageSeed: 'phinies-product-hair',
  },
  {
    title: 'Jewelry',
    description: 'Elegant pieces that add a refined shine to your full glam.',
    imageSeed: 'phinies-product-jewelry',
  },
  {
    title: 'Beauty Products',
    description: 'Curated beauty essentials for everyday glow and long-lasting style.',
    imageSeed: 'phinies-product-beauty',
  },
  {
    title: 'Hair Care Products',
    description: 'Care and treatment options to keep your look healthy and polished.',
    imageSeed: 'phinies-product-care',
  },
];

export default function ProductsPage() {
  return (
    <>
      <section className="section" aria-label="Products">
        <div className="container">
          <Reveal>
            <SectionHeader
              kicker="Products"
              title="Available for pickup and delivery"
              description="Premium hair, jewelry, and beauty products for your everyday glow."
              align="center"
            />
          </Reveal>

          <div className={styles.grid}>
            {products.map((p) => (
              <Reveal key={p.title}>
                <ProductCard
                  title={p.title}
                  description={p.description}
                  imageSrc={`https://picsum.photos/seed/${p.imageSeed}/1000/700`}
                  waHref={buildOrderHref(p.title)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.subtle} section`} aria-label="Ordering guide">
        <div className="container">
          <Reveal>
            <SectionHeader
              kicker="How it Works"
              title="Order with confidence, confirm on WhatsApp"
              description="Send your request, and we will confirm the best options and delivery details."
              align="center"
            />
          </Reveal>

          <div className={styles.steps}>
            {[
              { title: 'Choose a product', text: 'Pick what you want to order and tap the WhatsApp button.' },
              { title: 'Confirm availability', text: 'We reply with pricing and the best match for your needs.' },
              { title: 'Pickup or delivery', text: 'We coordinate pickup or delivery location and timing.' },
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
    </>
  );
}

