'use client';

import { FormEvent, useMemo, useState } from 'react';
import styles from './BookingForm.module.css';

const WHATSAPP_NUMBER = '233546862331';
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  dateTime: string;
  location: 'Walk-in' | 'Home Service';
  notes: string;
};

function buildBookingDetails(state: FormState) {
  const lines = [
    'PHINIES BEAUTY AND HAIR - Booking Request',
    `Full Name: ${state.fullName}`,
    `Phone: ${state.phone}`,
    `Email: ${state.email}`,
    `Service: ${state.service}`,
    `Preferred Date & Time: ${state.dateTime}`,
    `Location: ${state.location}`,
    `Additional Notes: ${state.notes || '(none)'}`,
  ];
  return lines.join('\n');
}

function buildWhatsAppMessage(state: FormState) {
  const lines = [
    'Hi PHINIES,',
    '',
    "I'd like to book the following luxury beauty & hair appointment:",
    `Full Name: ${state.fullName}`,
    `Phone Number: ${state.phone}`,
    `Email: ${state.email}`,
    `Service: ${state.service || 'Service'}`,
    `Preferred Date & Time: ${state.dateTime}`,
    `Location: ${state.location}`,
    `Additional Notes: ${state.notes || '(none)'}`,
    '',
    'Please confirm availability and pricing on WhatsApp.',
  ];

  return lines.join('\n');
}

export default function BookingForm({ defaultService }: { defaultService?: string }) {
  const services = useMemo(
    () => [
      'Wig Installation',
      'Wig Making',
      'Ponytails',
      'Sew-ins',
      'Hair Wash & Treatment',
      'Lash Extensions',
      'Bridal Hair',
      'Makeup',
      'Brow Tint',
      'Brow Lamination',
      'Semi-Permanent Brows',
    ],
    []
  );

  const [toast, setToast] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    service: defaultService ?? '',
    dateTime: '',
    location: 'Walk-in',
    notes: '',
  });

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formEl = e.currentTarget;
    if (typeof formEl.reportValidity === 'function' && !formEl.reportValidity()) return;

    const details = buildWhatsAppMessage(form);
    const url = `${WHATSAPP_BASE}?text=${encodeURIComponent(details)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const onCopy = async () => {
    try {
      const text = buildBookingDetails(form);
      await navigator.clipboard.writeText(text);
      showToast('Booking details copied');
    } catch {
      showToast('Copy failed. You can still submit the form.');
    }
  };

  return (
    <>
      {toast ? <div className={`${styles.toast} ${styles.toastShow}`}>{toast}</div> : null}
      <form className={styles.form} onSubmit={onSubmit} aria-label="Booking form">
        <div className={styles.fieldRow}>
          <label className={styles.label}>
            Full Name
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              placeholder="Your full name"
              required
              onChange={(ev) => setForm((s) => ({ ...s, fullName: ev.target.value }))}
            />
          </label>
          <label className={styles.label}>
            Phone Number
            <input
              type="tel"
              name="phone"
              value={form.phone}
              placeholder="Your phone number"
              required
              onChange={(ev) => setForm((s) => ({ ...s, phone: ev.target.value }))}
            />
          </label>
        </div>

        <label className={styles.label}>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            placeholder="you@example.com"
            required
            onChange={(ev) => setForm((s) => ({ ...s, email: ev.target.value }))}
          />
        </label>

        <label className={styles.label}>
          Service Selection
          <select
            name="service"
            value={form.service}
            required
            onChange={(ev) => setForm((s) => ({ ...s, service: ev.target.value }))}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <div className={styles.fieldRow}>
          <label className={styles.label}>
            Preferred Date &amp; Time
            <input
              type="datetime-local"
              name="dateTime"
              value={form.dateTime}
              required
              onChange={(ev) => setForm((s) => ({ ...s, dateTime: ev.target.value }))}
            />
          </label>

          <label className={styles.label}>
            Location
            <select
              name="location"
              value={form.location}
              required
              onChange={(ev) =>
                setForm((s) => ({
                  ...s,
                  location: ev.target.value as FormState['location'],
                }))
              }
            >
              <option value="Walk-in">Walk-in</option>
              <option value="Home Service">Home Service</option>
            </select>
          </label>
        </div>

        <label className={styles.label}>
          Additional Notes
          <textarea
            name="notes"
            rows={4}
            value={form.notes}
            placeholder="Any notes (style preference, lash type, brow notes, delivery/pickup preference, etc.)"
            onChange={(ev) => setForm((s) => ({ ...s, notes: ev.target.value }))}
          />
        </label>

        <div className={styles.actions}>
          <button className="btn btnPrimary" type="submit">
            WhatsApp Consultation
          </button>
          <button className="btn btnOutline" type="button" onClick={onCopy}>
            Copy Booking Details
          </button>
        </div>

        <p className={styles.footnote}>
          After submission, you will be redirected to WhatsApp to send your booking request to PHINIES.
        </p>
      </form>
    </>
  );
}

