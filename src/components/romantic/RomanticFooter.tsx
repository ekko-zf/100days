'use client';

import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export function RomanticFooter() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="text-center py-8 mt-12"
    >
      <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
        <span>为你精心打造</span>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
        </motion.div>
        <span>记录每一个美好瞬间</span>
      </div>
    </motion.div>
  );
}

