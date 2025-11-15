'use client';

import { useEffect, useState } from 'react';
import { getTimeOfDay, getCurrentDate } from '@/lib/utils/date';
import { GREETINGS } from '@/lib/constants';
import { motion } from 'framer-motion';

export function Greeting() {
  const [greeting, setGreeting] = useState('');
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const timeOfDay = getTimeOfDay();
    const greetings = GREETINGS[timeOfDay];
    const randomGreeting =
      greetings[Math.floor(Math.random() * greetings.length)];
    setGreeting(randomGreeting);
    setCurrentDate(getCurrentDate());
  }, []);

  return (
    <motion.div
      className="mb-8 rounded-2xl bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-8 text-center shadow-lg border border-pink-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="mb-2 text-3xl font-bold text-gray-800">{greeting}</h1>
      <p className="text-gray-600">{currentDate}</p>
      <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-lg font-medium text-orange-600">
        <span>连续学习 7 天</span>
        <span className="text-2xl">🔥</span>
      </div>
    </motion.div>
  );
}
