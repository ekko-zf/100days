'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Heart {
  id: number;
  x: number;
  delay: number;
  duration: number;
}

export function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const createHeart = () => {
      const newHeart: Heart = {
        id: Date.now() + Math.random(),
        x: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 2,
      };
      setHearts(prev => [...prev, newHeart]);
    };

    // 初始创建几个
    for (let i = 0; i < 3; i++) {
      setTimeout(() => createHeart(), i * 1000);
    }

    // 每隔一段时间创建新的
    const interval = setInterval(createHeart, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ 
              opacity: 0, 
              y: '100vh',
              x: `${heart.x}%`,
              scale: 0 
            }}
            animate={{ 
              opacity: [0, 1, 1, 0],
              y: '-10vh',
              scale: [0, 1, 1, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: heart.duration,
              delay: heart.delay,
              ease: 'easeOut'
            }}
            className="absolute text-2xl"
            style={{ left: `${heart.x}%` }}
          >
            💕
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

