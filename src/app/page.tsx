'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, Calendar, ArrowRight, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { RomanticGreeting } from '@/components/romantic/RomanticGreeting';
import { RomanticFooter } from '@/components/romantic/RomanticFooter';
import { CheckInCard } from '@/components/checkin/CheckInCard';

interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export default function HomePage() {
  const router = useRouter();
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    const storedNotes = localStorage.getItem('notes');
    if (storedNotes) {
      const parsedNotes = JSON.parse(storedNotes);
      const sortedNotes = parsedNotes.sort(
        (a: Note, b: Note) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
      setNotes(sortedNotes);
    }

    const handleStorageChange = () => {
      const updatedNotes = localStorage.getItem('notes');
      if (updatedNotes) {
        const parsedNotes = JSON.parse(updatedNotes);
        const sortedNotes = parsedNotes.sort(
          (a: Note, b: Note) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
        setNotes(sortedNotes);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('notesUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('notesUpdated', handleStorageChange);
    };
  }, []);

  const handleNoteClick = (id: string) => {
    router.push(`/editor?id=${id}`);
  };

  const getPreview = (content: string) => {
    const text = content.replace(/<[^>]*>/g, '').trim();
    return text.length > 200 ? text.substring(0, 200) + '...' : text;
  };

  const getTimeAgo = (date: string) => {
    const now = new Date();
    const updated = new Date(date);
    const diffInSeconds = Math.floor((now.getTime() - updated.getTime()) / 1000);
    
    if (diffInSeconds < 60) return '刚刚';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} 分钟前`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} 小时前`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} 天前`;
    
    return updated.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50/50">
      <div className="max-w-5xl mx-auto px-10 py-16">
        {/* 浪漫问候 */}
        <RomanticGreeting />

        {/* 打卡卡片 */}
        <div className="mb-12">
          <CheckInCard />
        </div>

        {/* 标题区域 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight leading-tight">
            所有笔记
          </h1>
          <p className="text-lg text-gray-600 font-medium">
            {notes.length > 0 
              ? `共 ${notes.length} 篇笔记 · 记录你的学习之旅` 
              : '开始记录你的学习之旅'}
          </p>
        </motion.div>

        {/* 笔记列表 */}
        {notes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-24"
          >
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mx-auto mb-6 shadow-inner">
              <FileText className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">还没有笔记</h2>
            <p className="text-gray-500 text-lg mb-8">点击侧边栏的"新建笔记"开始创作</p>
          </motion.div>
        ) : (
          <div className="grid gap-6">
            {notes.map((note, index) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => handleNoteClick(note.id)}
                className="group cursor-pointer bg-white rounded-2xl p-8 hover:shadow-xl hover:shadow-gray-900/5 border border-gray-200/60 hover:border-gray-300/60 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors leading-tight pr-4">
                    {note.title || '未命名笔记'}
                  </h2>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="flex-shrink-0"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gray-100 group-hover:bg-gray-900 flex items-center justify-center transition-colors duration-300">
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
                    </div>
                  </motion.div>
                </div>
                <p className="text-gray-600 text-[15px] leading-relaxed mb-6 line-clamp-3 font-medium">
                  {getPreview(note.content) || '暂无内容预览'}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">{getTimeAgo(note.updatedAt)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">
                      {new Date(note.updatedAt).toLocaleDateString('zh-CN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* 浪漫底部 */}
        {notes.length > 0 && <RomanticFooter />}
      </div>
    </div>
  );
}
