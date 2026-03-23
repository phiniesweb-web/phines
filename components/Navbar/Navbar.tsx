'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import styles from './Navbar.module.css';

const WHATSAPP_NUMBER = '233546862331';
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const items = useMemo(
    () => [
      { href: '/', label: 'Home' },
      { href: '/about', label: 'About' },
      { href: '/services', label: 'Services' },
      { href: '/products', label: 'Products' },
      { href: '/reviews', label: 'Reviews' },
      { href: '/booking', label: 'Booking' },
      { href: '/contact', label: 'Contact' },
    ],
    []
  );

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.wrap}`}>
        <Link
          href="/"
          className={styles.brand}
          aria-label="PHINIES BEAUTY AND HAIR home"
          onClick={() => setIsOpen(false)}
        >
          PHINIES BEAUTY AND HAIR
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-label="Open menu"
          aria-expanded={isOpen}
          aria-controls="primary-nav"
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className={styles.menuIcon} aria-hidden="true" />
        </button>

        <nav
          id="primary-nav"
          className={`${styles.navLinks} ${isOpen ? styles.open : ''}`}
          aria-label="Primary"
        >
          {items.map((item) => {
            const isActive = item.href === '/'
              ? pathname === '/'
              : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a
          className={`btn btnPrimary ${styles.cta}`}
          href={`${WHATSAPP_BASE}?text=${encodeURIComponent(
            'Hi PHINIES, I would like to book a luxury hair and beauty appointment. Please confirm availability and pricing.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp to Book
        </a>
      </div>
    </header>
  );
}

