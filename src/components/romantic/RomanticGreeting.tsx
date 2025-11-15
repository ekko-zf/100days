'use client';

import { useState, useEffect } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const greetings = [
  { time: [6, 12], text: '早上好，新的一天开始了', emoji: '🌅', color: 'from-amber-100 to-orange-50' },
  { time: [12, 14], text: '中午好，记得好好休息', emoji: '☀️', color: 'from-yellow-100 to-amber-50' },
  { time: [14, 18], text: '下午好，继续加油哦', emoji: '🌸', color: 'from-pink-100 to-rose-50' },
  { time: [18, 22], text: '晚上好，今天辛苦啦', emoji: '🌙', color: 'from-purple-100 to-pink-50' },
  { time: [22, 24], text: '夜深了，早点休息', emoji: '✨', color: 'from-indigo-100 to-purple-50' },
  { time: [0, 6], text: '夜深了，早点休息', emoji: '✨', color: 'from-indigo-100 to-purple-50' },
];

const encouragements = [
  '每一次努力，都值得被记录 💕',
  '你的进步，是我最开心的事 ✨',
  '慢慢来，我会一直陪着你 🌸',
  '今天的你，比昨天更闪耀 ⭐',
  '学习路上，你从不孤单 💝',
];

export function RomanticGreeting() {
  const [greeting, setGreeting] = useState(greetings[0]);
  const [encouragement, setEncouragement] = useState(encouragements[0]);

  useEffect(() => {
    const hour = new Date().getHours();
    const currentGreeting = greetings.find(g => {
      if (g.time[0] <= g.time[1]) {
        return hour >= g.time[0] && hour < g.time[1];
      } else {
        return hour >= g.time[0] || hour < g.time[1];
      }
    }) || greetings[0];
    setGreeting(currentGreeting);

    // 随机选择鼓励语
    setEncouragement(encouragements[Math.floor(Math.random() * encouragements.length)]);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`bg-gradient-to-br ${greeting.color} rounded-2xl p-6 mb-8 border border-pink-200/30 shadow-sm`}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{greeting.emoji}</span>
            <h2 className="text-xl font-bold text-gray-900">{greeting.text}</h2>
          </div>
          <p className="text-gray-700 font-medium">{encouragement}</p>
        </div>
        <motion.div
          animate={{ 
            rotate: [0, 10, -10, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3
          }}
          className="text-3xl"
        >
          💝
        </motion.div>
      </div>
    </motion.div>
  );
}

