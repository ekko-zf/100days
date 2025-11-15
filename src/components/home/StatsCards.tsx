'use client';

import { Card } from '@/components/ui/card';
import { Flame, FileText, Clock, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { 
    icon: Flame, 
    label: '连续学习', 
    value: '7天', 
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200'
  },
  { 
    icon: FileText, 
    label: '总笔记', 
    value: '2篇', 
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200'
  },
  { 
    icon: Clock, 
    label: '学习时长', 
    value: '3.5hrs', 
    color: 'text-green-500',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200'
  },
  { 
    icon: Trophy, 
    label: '成就徽章', 
    value: '2个', 
    color: 'text-purple-500',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200'
  },
];

export function StatsCards() {
  return (
    <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Card className={`p-6 text-center transition-all hover:scale-105 hover:shadow-xl border-2 ${stat.borderColor} ${stat.bgColor}`}>
            <stat.icon className={`mx-auto mb-3 h-10 w-10 ${stat.color}`} />
            <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
            <p className="mt-1 text-sm text-gray-600">{stat.label}</p>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
