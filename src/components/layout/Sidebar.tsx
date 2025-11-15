'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Plus, Home, Heart, Trophy, CloudRain, FolderPlus } from 'lucide-react';
import { motion } from 'framer-motion';
import { Folder as FolderType, Note } from '@/types/folder';
import { getAllFolders, getAllNotes, createFolder } from '@/lib/storage/folder';
import { FolderTree } from '@/components/folder/FolderTree';

export function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [notes, setNotes] = useState<Note[]>([]);
  const [folders, setFolders] = useState<FolderType[]>([]);
  const [selectedFolderId, setSelectedFolderId] = useState<string | undefined>();
  const [showNewFolderInput, setShowNewFolderInput] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  const loadData = () => {
    setNotes(getAllNotes());
    setFolders(getAllFolders());
  };

  useEffect(() => {
    loadData();

    const handleStorageChange = () => {
      loadData();
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('notesUpdated', handleStorageChange);
    window.addEventListener('foldersUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('notesUpdated', handleStorageChange);
      window.removeEventListener('foldersUpdated', handleStorageChange);
    };
  }, []);

  const handleNewNote = () => {
    router.push('/editor');
  };

  const handleCreateFolder = () => {
    if (newFolderName.trim()) {
      createFolder(newFolderName, selectedFolderId);
      setNewFolderName('');
      setShowNewFolderInput(false);
      loadData();
    }
  };

  const handleFolderSelect = (folderId?: string) => {
    setSelectedFolderId(folderId);
    // 可以根据选择的文件夹过滤首页显示
    router.push('/');
  };

  const handleHomeClick = () => {
    setSelectedFolderId(undefined);
    router.push('/');
  };

  return (
    <aside className="w-72 border-r border-gray-200/60 bg-gradient-to-b from-white to-gray-50/30 flex flex-col backdrop-blur-xl">
      {/* Logo 区域 */}
      <div className="p-8 pb-6">
        <div className="flex items-center gap-3 mb-2">
          <motion.div
            animate={{ 
              rotate: [0, 5, -5, 5, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              repeatDelay: 2
            }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 via-rose-500 to-pink-600 flex items-center justify-center shadow-lg shadow-pink-500/20"
          >
            <Heart className="w-5 h-5 text-white fill-white" />
          </motion.div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              小张的学习花园
            </h1>
            <p className="text-xs text-gray-500 mt-0.5 font-medium">为你精心打造的笔记空间</p>
          </div>
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="px-6 pb-6 space-y-2">
        <motion.button
          onClick={handleNewNote}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-2.5 px-5 py-3.5 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white rounded-xl hover:shadow-lg hover:shadow-gray-900/20 transition-all duration-300 text-sm font-semibold relative overflow-hidden group"
        >
          <span className="relative z-10 flex items-center gap-2">
            <Plus className="w-4.5 h-4.5" />
            新建笔记
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.button>
        
        <motion.button
          onClick={() => setShowNewFolderInput(!showNewFolderInput)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-2.5 px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all duration-300 text-sm font-medium"
        >
          <FolderPlus className="w-4 h-4" />
          新建文件夹
        </motion.button>
        
        {/* 新建文件夹输入 */}
        {showNewFolderInput && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleCreateFolder();
                } else if (e.key === 'Escape') {
                  setShowNewFolderInput(false);
                  setNewFolderName('');
                }
              }}
              placeholder="文件夹名称"
              autoFocus
              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            />
            <button
              onClick={handleCreateFolder}
              className="px-3 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors text-sm font-medium"
            >
              创建
            </button>
          </motion.div>
        )}
      </div>

      {/* 导航 */}
      <nav className="flex-1 overflow-y-auto px-4 pb-6">
        <motion.button
          onClick={handleHomeClick}
          whileHover={{ x: 4 }}
          className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm transition-all duration-200 mb-2 ${
            pathname === '/'
              ? 'bg-gray-900 text-white shadow-md shadow-gray-900/10'
              : 'text-gray-700 hover:bg-gray-100/80'
          }`}
        >
          <Home className={`w-4.5 h-4.5 ${pathname === '/' ? 'text-white' : 'text-gray-500'}`} />
          <span className="font-medium">所有笔记</span>
        </motion.button>

        <motion.button
          onClick={() => router.push('/rewards')}
          whileHover={{ x: 4 }}
          className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm transition-all duration-200 mb-2 ${
            pathname === '/rewards'
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/20'
              : 'text-gray-700 hover:bg-gray-100/80'
          }`}
        >
          <Trophy className={`w-4.5 h-4.5 ${pathname === '/rewards' ? 'text-white' : 'text-gray-500'}`} />
          <span className="font-medium">奖励系统</span>
        </motion.button>

        <motion.button
          onClick={() => router.push('/entertainment')}
          whileHover={{ x: 4 }}
          className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm transition-all duration-200 mb-2 ${
            pathname === '/entertainment'
              ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md shadow-blue-500/20'
              : 'text-gray-700 hover:bg-gray-100/80'
          }`}
        >
          <CloudRain className={`w-4.5 h-4.5 ${pathname === '/entertainment' ? 'text-white' : 'text-gray-500'}`} />
          <span className="font-medium">娱乐中心</span>
        </motion.button>

        {/* 笔记列表 */}
        <div className="mt-6">
          <div className="px-4 mb-3">
            <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              所有笔记
            </h2>
          </div>
          {notes.length === 0 && folders.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <Home className="w-8 h-8 text-gray-300" />
              </div>
              <p className="text-sm text-gray-400 font-medium">还没有笔记</p>
              <p className="text-xs text-gray-400 mt-1">创建你的第一篇笔记</p>
            </div>
          ) : (
            <FolderTree
              folders={folders}
              notes={notes}
              onFolderChange={loadData}
              selectedFolderId={selectedFolderId}
              onFolderSelect={handleFolderSelect}
            />
          )}
        </div>
      </nav>
    </aside>
  );
}
