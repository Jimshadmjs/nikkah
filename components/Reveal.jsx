'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';

// "armed" turns true once the envelope has opened. Until then nothing is hidden.
export const ArmedContext = createContext(false);

export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const armed = useContext(ArmedContext);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!armed || shown) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [armed, shown]);

  return (
    <Tag ref={ref} className={`reveal ${armed ? 'armed' : ''} ${shown ? 'in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
