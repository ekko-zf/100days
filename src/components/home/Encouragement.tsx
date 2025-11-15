'use client';

import { useEffect, useState } from 'react';
import { ENCOURAGEMENTS } from '@/lib/constants';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

export function Encouragement() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const randomMessage =
      ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)];
    setMessage(randomMessage);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <Card className="border-2 border-pink-200 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 p-8 text-center shadow-lg">
        <div className="text-5xl mb-3">💕</div>
        <p className="text-xl font-semibold text-gray-800 mb-2">{message}</p>
        <p className="text-sm text-gray-600">你的进步我都看在眼里 ✨</p>
      </Card>
    </motion.div>
  );
}
