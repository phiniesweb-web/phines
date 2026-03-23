'use client';

import { useEffect, useState } from 'react';
import styles from './LimitedSlotsBadge.module.css';

export default function LimitedSlotsBadge() {
  const [slots, setSlots] = useState<number>(5);

  useEffect(() => {
    const now = new Date();
    const computed = Math.max(3, 12 - (now.getDate() % 9));
    setSlots(computed);
  }, []);

  return (
    <span className={styles.badge} aria-live="polite">
      Limited slots available this week - {slots} left
    </span>
  );
}

