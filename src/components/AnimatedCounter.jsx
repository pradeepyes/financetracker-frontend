import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

function AnimatedCounter({ value, prefix = '' }) {
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) => `${prefix}${current.toFixed(2)}`);
  const [displayValue, setDisplayValue] = useState(`${prefix}0.00`);

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useEffect(() => {
    const unsubscribe = display.on('change', (v) => setDisplayValue(v));
    return unsubscribe;
  }, [display]);

  return <motion.span>{displayValue}</motion.span>;
}

export default AnimatedCounter;