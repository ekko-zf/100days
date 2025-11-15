'use client';

import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export function FloatingButton() {
  const router = useRouter();

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-40"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <Button
        size="lg"
        className="h-16 w-16 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 shadow-2xl hover:shadow-pink-500/50 hover:from-pink-600 hover:to-purple-700 transition-all"
        onClick={() => router.push('/editor')}
      >
        <Plus className="h-8 w-8 text-white" />
      </Button>
    </motion.div>
  );
}
