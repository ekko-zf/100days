'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, CloudRain } from 'lucide-react';
import Link from 'next/link';
import { RainyRelax } from '@/components/entertainment/RainyRelax';

export default function EntertainmentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50/50">
      <div className="max-w-6xl mx-auto px-10 py-16">
        {/* 返回按钮 */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">返回首页</span>
        </Link>

        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <CloudRain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
                娱乐中心
              </h1>
              <p className="text-lg text-gray-600 mt-1">学累了，来这里放松一下吧 💕</p>
            </div>
          </div>
        </motion.div>

        {/* 雨天放松模块 */}
        <RainyRelax />
      </div>
    </div>
  );
}

