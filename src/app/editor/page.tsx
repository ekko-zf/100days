'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { EditorToolbar } from '@/components/editor/EditorToolbar';
import { FormatOptimizer } from '@/components/editor/FormatOptimizer';
import { formatTextToMarkdown } from '@/lib/formatAssistant/textFormatter';
import { marked } from 'marked';
import { Save, Sparkles, Check, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EditorPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const noteId = searchParams.get('id');
  const [title, setTitle] = useState('');
  const [showOptimizer, setShowOptimizer] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: '开始写下你的想法...',
      }),
    ],
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none focus:outline-none min-h-[600px] px-10 py-16',
      },
    },
  });

  useEffect(() => {
    if (noteId && editor) {
      const notes = JSON.parse(localStorage.getItem('notes') || '[]');
      const note = notes.find((n: any) => n.id === noteId);
      if (note) {
        setTitle(note.title);
        editor.commands.setContent(note.content || '');
      }
    } else if (!noteId && editor) {
      // 新笔记，清空内容
      setTitle('');
      editor.commands.clearContent();
    }
  }, [noteId, editor]);

  const handleSave = useCallback(() => {
    if (!editor) return;

    setSaveStatus('saving');
    const content = editor.getHTML();
    const notes = JSON.parse(localStorage.getItem('notes') || '[]');
    const now = new Date().toISOString();

    if (noteId) {
      const index = notes.findIndex((n: any) => n.id === noteId);
      if (index !== -1) {
        notes[index] = {
          ...notes[index],
          title: title || '未命名笔记',
          content,
          updatedAt: now,
          // 保持原有的folderId
          folderId: notes[index].folderId,
        };
      }
    } else {
      const newNote = {
        id: Date.now().toString(),
        title: title || '未命名笔记',
        content,
        createdAt: now,
        updatedAt: now,
        folderId: undefined, // 默认在根目录
      };
      notes.push(newNote);
      router.replace(`/editor?id=${newNote.id}`);
    }

    localStorage.setItem('notes', JSON.stringify(notes));
    window.dispatchEvent(new Event('notesUpdated'));

    setSaveStatus('saved');
    setTimeout(() => setSaveStatus('idle'), 2000);
  }, [editor, title, noteId, router]);

  useEffect(() => {
    if (!editor) return;
    const autoSaveTimer = setInterval(() => {
      handleSave();
    }, 30000);
    return () => clearInterval(autoSaveTimer);
  }, [editor, handleSave]);

  const handleOptimize = () => {
    // 不关闭面板，让用户看到优化结果
    // setShowOptimizer(false);
  };

  if (!editor) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-400">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50/30 relative">
      {/* 浪漫背景装饰 */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-20 right-20 w-64 h-64 bg-pink-200/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-200/10 rounded-full blur-3xl" />
      </div>
      {/* 顶部工具栏 */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-2xl border-b border-gray-200/60 shadow-sm relative">
        <div className="max-w-5xl mx-auto px-10 py-6">
          <div className="flex items-center justify-between gap-6">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="笔记标题..."
              className="flex-1 text-3xl font-bold bg-transparent border-none outline-none text-gray-900 placeholder:text-gray-400"
            />
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowOptimizer(!showOptimizer)}
                className="px-5 py-2.5 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all duration-200 flex items-center gap-2 font-medium"
              >
                <Sparkles className="w-4 h-4" />
                优化格式
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                className="px-6 py-2.5 text-sm bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl hover:shadow-lg hover:shadow-gray-900/20 transition-all duration-200 flex items-center gap-2 font-semibold relative overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  {saveStatus === 'saving' && (
                    <motion.span
                      key="saving"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      保存中
                    </motion.span>
                  )}
                  {saveStatus === 'saved' && (
                    <motion.span
                      key="saved"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      已保存
                    </motion.span>
                  )}
                  {saveStatus === 'idle' && (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      保存
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* 格式优化面板 */}
      <AnimatePresence>
        {showOptimizer && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="max-w-5xl mx-auto px-10 py-4 overflow-hidden"
          >
            <FormatOptimizer editor={editor} onOptimize={handleOptimize} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 编辑器 */}
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="border-b border-gray-200/60">
          <EditorToolbar editor={editor} />
        </div>
        <div className="min-h-[600px] bg-white rounded-b-2xl shadow-sm">
          <EditorContent editor={editor} />
        </div>
      </div>

      {/* 底部浪漫提示 */}
      <div className="max-w-5xl mx-auto px-10 py-6 relative z-10">
        <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
          <Heart className="w-4 h-4 text-pink-400" />
          <span>自动保存已开启，放心记录每一个想法</span>
        </div>
      </div>
    </div>
  );
}
