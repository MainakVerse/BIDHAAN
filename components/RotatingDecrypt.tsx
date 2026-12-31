'use client';

import { useEffect, useState } from 'react';
import DecryptedText from './DecryptedText';

const PHRASES = ['Digital Healthcare', 'Secure Medical History', 'Personalized Caregiving'];

export default function RotatingDecrypt({ hold = 2600 }: { hold?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setI(n => (n + 1) % PHRASES.length), hold);
    return () => clearTimeout(t);
  }, [i, hold]);

  return (
    <DecryptedText
      key={i}
      text={PHRASES[i]}
      animateOn="view"
      sequential
      revealDirection="start"
      speed={45}
      scrambleColor="#2bb673"
      parentClassName="decrypt-phrase"
    />
  );
}
