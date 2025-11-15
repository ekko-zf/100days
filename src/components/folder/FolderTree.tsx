'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Folder, 
  FolderOpen, 
  ChevronRight, 
  ChevronDown, 
  FileText, 
  MoreVertical,
  Plus,
  Edit2,
  Trash2,
  Move,
  FilePlus
} from 'lucide-react';
import { Folder as FolderType, Note } from '@/types/folder';
import { 
  getFolderTree, 
  getNotesInFolder, 
  deleteFolder, 
  moveNoteToFolder,
  createFolder,
  updateFolder,
  deleteNote,
  getAllNotes,
  saveNotes
} from '@/lib/storage/folder';
import { useRouter, usePathname } from 'next/navigation';

interface FolderTreeProps {
  folders: FolderType[];
  notes: Note[];
  onFolderChange?: () => void;
  selectedFolderId?: string;
  onFolderSelect?: (folderId?: string) => void;
}

export function FolderTree({ 
  folders, 
  notes,
  onFolderChange,
  selectedFolderId,
  onFolderSelect 
}: FolderTreeProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [activeFolderMenu, setActiveFolderMenu] = useState<string | null>(null);
  const [activeNoteMenu, setActiveNoteMenu] = useState<string | null>(null);
  const [draggedNoteId, setDraggedNoteId] = useState<string | null>(null);
  const [dragOverFolderId, setDragOverFolderId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const noteMenuRef = useRef<HTMLDivElement>(null);

  // 点击外部关闭菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      
      // 关闭文件夹菜单
      if (activeFolderMenu && menuRef.current && !menuRef.current.contains(target)) {
        const clickedElement = (event.target as HTMLElement).closest('[data-folder-menu-button]');
        if (!clickedElement) {
          setActiveFolderMenu(null);
        }
      }
      
      // 关闭笔记菜单
      if (activeNoteMenu && noteMenuRef.current && !noteMenuRef.current.contains(target)) {
        const clickedElement = (event.target as HTMLElement).closest('[data-note-menu-button]');
        if (!clickedElement) {
          setActiveNoteMenu(null);
        }
      }
    };

    if (activeFolderMenu || activeNoteMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [activeFolderMenu, activeNoteMenu]);

  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev => {
      const newSet = new Set(prev);
      if (newSet.has(folderId)) {
        newSet.delete(folderId);
      } else {
        newSet.add(folderId);
      }
      return newSet;
    });
  };

  const handleFolderClick = (folderId?: string) => {
    if (onFolderSelect) {
      onFolderSelect(folderId);
    }
  };

  const handleCreateNoteInFolder = (folderId: string) => {
    // 创建新笔记并设置folderId
    const notes = getAllNotes();
    const now = new Date().toISOString();
    const newNote = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      title: '未命名笔记',
      content: '',
      createdAt: now,
      updatedAt: now,
      folderId: folderId,
    };
    notes.push(newNote);
    
    // 保存笔记
    saveNotes(notes);
    
    // 触发更新
    if (onFolderChange) {
      onFolderChange();
    }
    
    // 关闭菜单
    setActiveFolderMenu(null);
    
    // 展开文件夹（如果还没展开）
    setExpandedFolders(prev => new Set([...prev, folderId]));
    
    // 跳转到编辑器
    router.push(`/editor?id=${newNote.id}`);
  };

  const handleNoteClick = (noteId: string, e?: React.MouseEvent) => {
    // 如果点击的是菜单按钮，不触发跳转
    if (e && (e.target as HTMLElement).closest('[data-note-menu-button]')) {
      return;
    }
    router.push(`/editor?id=${noteId}`);
  };

  const handleDeleteNote = (noteId: string) => {
    const note = notes.find(n => n.id === noteId);
    if (confirm(`确定要删除笔记"${note?.title || '未命名笔记'}"吗？此操作无法撤销。`)) {
      if (deleteNote(noteId)) {
        setActiveNoteMenu(null);
        if (onFolderChange) {
          onFolderChange();
        }
        // 如果当前正在编辑这个笔记，跳转到首页
        if (pathname === `/editor?id=${noteId}`) {
          router.push('/');
        }
      }
    }
  };

  // 拖拽处理
  const handleNoteDragStart = (e: React.DragEvent, noteId: string) => {
    setDraggedNoteId(noteId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', noteId);
    // 创建自定义拖拽图像
    const dragImage = document.createElement('div');
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-1000px';
    dragImage.textContent = notes.find(n => n.id === noteId)?.title || '笔记';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleNoteDragEnd = () => {
    setDraggedNoteId(null);
    setDragOverFolderId(null);
  };

  const handleFolderDragOver = (e: React.DragEvent, folderId: string) => {
    if (draggedNoteId) {
      e.preventDefault();
      e.stopPropagation();
      setDragOverFolderId(folderId);
      e.dataTransfer.dropEffect = 'move';
    }
  };

  const handleFolderDragLeave = (e: React.DragEvent) => {
    // 只有当鼠标真正离开文件夹区域时才清除
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX;
    const y = e.clientY;
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
      setDragOverFolderId(null);
    }
  };

  const handleFolderDrop = (e: React.DragEvent, folderId: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (draggedNoteId) {
      moveNoteToFolder(draggedNoteId, folderId);
      if (onFolderChange) {
        onFolderChange();
      }
      // 展开目标文件夹
      setExpandedFolders(prev => new Set([...prev, folderId]));
    }
    
    setDraggedNoteId(null);
    setDragOverFolderId(null);
  };

  const handleRootDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (draggedNoteId) {
      moveNoteToFolder(draggedNoteId, undefined);
      if (onFolderChange) {
        onFolderChange();
      }
    }
    
    setDraggedNoteId(null);
    setDragOverFolderId(null);
  };

  // 渲染笔记项
  const renderNote = (note: Note, level: number = 0, inFolder: boolean = false) => {
    const isMenuOpen = activeNoteMenu === note.id;
    const isDragging = draggedNoteId === note.id;
    const paddingLeft = inFolder ? 28 + level * 16 : 16;
    const isRootNote = !inFolder;

    return (
      <div
        key={note.id}
        draggable
        onDragStart={(e) => handleNoteDragStart(e, note.id)}
        onDragEnd={handleNoteDragEnd}
        className={`relative group ${isDragging ? 'opacity-50' : ''}`}
      >
        <button
          onClick={(e) => handleNoteClick(note.id, e)}
          className={`w-full text-left transition-all duration-200 ${
            isRootNote 
              ? 'px-4 py-3.5 rounded-xl text-sm'
              : 'px-3 py-2 rounded-lg text-sm'
          } ${
            pathname === `/editor?id=${note.id}`
              ? isRootNote 
                ? 'bg-gray-900 text-white shadow-lg'
                : 'bg-gray-900 text-white'
              : 'text-gray-700 hover:bg-gray-100/80' + (isRootNote ? ' hover:shadow-sm' : '')
          }`}
          style={{ paddingLeft: `${paddingLeft}px` }}
        >
          <div className="flex items-center justify-between mb-0">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <FileText className={`${isRootNote ? 'w-4 h-4' : 'w-3.5 h-3.5'} flex-shrink-0 ${
                pathname === `/editor?id=${note.id}` ? 'text-white' : 'text-gray-400'
              }`} />
              <span className={`truncate ${isRootNote ? 'font-semibold text-[15px] leading-tight' : 'font-medium'}`}>
                {note.title || '未命名笔记'}
              </span>
            </div>
            
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
              <button
                data-note-menu-button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveNoteMenu(isMenuOpen ? null : note.id);
                }}
                className="p-1 rounded hover:bg-gray-200"
              >
                <MoreVertical className="w-3.5 h-3.5 text-gray-500" />
              </button>
            </div>
          </div>
          
          {/* 时间显示 */}
          <div className={`text-xs mt-1.5 ${pathname === `/editor?id=${note.id}` ? 'text-gray-300' : 'text-gray-500'}`}
            style={{ paddingLeft: `${isRootNote ? 24 : 20}px` }}>
            {isRootNote ? (
              new Date(note.updatedAt).toLocaleDateString('zh-CN', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })
            ) : (
              new Date(note.updatedAt).toLocaleDateString('zh-CN', {
                month: 'short',
                day: 'numeric',
              })
            )}
          </div>
        </button>

        {/* 笔记菜单 */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              ref={noteMenuRef}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute z-10 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[120px]"
              style={{ left: `${paddingLeft}px`, top: isRootNote ? 'calc(100% + 8px)' : '100%' }}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteNote(note.id);
                }}
                className="w-full text-left px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
              >
                <Trash2 className="w-3.5 h-3.5" />
                删除
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const handleDeleteFolder = (folderId: string) => {
    const folder = folders.find(f => f.id === folderId);
    const folderNotes = notes.filter(n => n.folderId === folderId);
    
    if (folderNotes.length > 0) {
      if (confirm(`确定要删除文件夹"${folder?.name}"吗？文件夹内的 ${folderNotes.length} 个笔记将被移动到根目录。`)) {
        if (deleteFolder(folderId, true)) {
          setActiveFolderMenu(null);
          if (onFolderChange) {
            onFolderChange();
          }
        } else {
          alert('删除失败，请确保文件夹内没有子文件夹。');
        }
      }
    } else {
      if (confirm(`确定要删除文件夹"${folder?.name}"吗？`)) {
        if (deleteFolder(folderId, false)) {
          setActiveFolderMenu(null);
          if (onFolderChange) {
            onFolderChange();
          }
        } else {
          alert('删除失败，请确保文件夹内没有子文件夹。');
        }
      }
    }
  };

  const renderFolder = (folder: FolderType, level: number = 0) => {
    const isExpanded = expandedFolders.has(folder.id);
    const isSelected = selectedFolderId === folder.id;
    const isDragOver = dragOverFolderId === folder.id;
    const folderNotes = notes.filter(n => n.folderId === folder.id);
    const subFolders = folders.filter(f => f.parentId === folder.id);

    return (
      <div key={folder.id}>
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer group transition-colors ${
            isSelected ? 'bg-gray-100' : 'hover:bg-gray-100/80'
          } ${isDragOver ? 'bg-blue-100 border-2 border-blue-400 border-dashed' : ''}`}
          style={{ paddingLeft: `${12 + level * 16}px` }}
          onClick={() => {
            handleFolderClick(folder.id);
            toggleFolder(folder.id);
          }}
          onDragOver={(e) => handleFolderDragOver(e, folder.id)}
          onDragLeave={handleFolderDragLeave}
          onDrop={(e) => handleFolderDrop(e, folder.id)}
        >
          <div className="flex items-center gap-1 flex-1 min-w-0">
            {subFolders.length > 0 || folderNotes.length > 0 ? (
              <motion.div
                animate={{ rotate: isExpanded ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronRight className="w-3 h-3 text-gray-400" />
              </motion.div>
            ) : (
              <div className="w-3 h-3" />
            )}
            {isExpanded ? (
              <FolderOpen className="w-4 h-4 text-blue-500 flex-shrink-0" />
            ) : (
              <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
            )}
            <span className="text-sm font-medium text-gray-700 truncate">
              {folder.name}
            </span>
            <span className="text-xs text-gray-400 ml-1">
              ({folderNotes.length})
            </span>
          </div>
          
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              data-folder-menu-button
              onClick={(e) => {
                e.stopPropagation();
                setActiveFolderMenu(activeFolderMenu === folder.id ? null : folder.id);
              }}
              className="p-1 rounded hover:bg-gray-200"
            >
              <MoreVertical className="w-3.5 h-3.5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* 文件夹菜单 */}
        <AnimatePresence>
          {activeFolderMenu === folder.id && (
            <motion.div
              ref={menuRef}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="relative"
              style={{ paddingLeft: `${12 + level * 16}px` }}
            >
              <div className="absolute z-10 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[140px]">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCreateNoteInFolder(folder.id);
                  }}
                  className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                >
                  <FilePlus className="w-3.5 h-3.5" />
                  新建文件
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const name = prompt('请输入新文件夹名称:');
                    if (name && name.trim()) {
                      createFolder(name, folder.id);
                      if (onFolderChange) onFolderChange();
                      setActiveFolderMenu(null);
                    }
                  }}
                  className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                >
                  <Plus className="w-3.5 h-3.5" />
                  新建子文件夹
                </button>
                <div className="border-t border-gray-200 my-1" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const name = prompt('请输入新名称:', folder.name);
                    if (name && name.trim()) {
                      updateFolder(folder.id, { name: name.trim() });
                      if (onFolderChange) onFolderChange();
                      setActiveFolderMenu(null);
                    }
                  }}
                  className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  重命名
                </button>
                <div className="border-t border-gray-200 my-1" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteFolder(folder.id);
                  }}
                  className="w-full text-left px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  删除
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 文件夹内的笔记和子文件夹 */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              {/* 子文件夹 */}
              {subFolders.map(subFolder => renderFolder(subFolder, level + 1))}
              
              {/* 文件夹内的笔记 */}
              {folderNotes.map((note) => renderNote(note, level + 1, true))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const rootFolders = folders.filter(f => !f.parentId);
  const rootNotes = notes.filter(n => !n.folderId);

  return (
    <div 
      className="space-y-1"
      onDragOver={(e) => {
        if (draggedNoteId) {
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
        }
      }}
      onDrop={handleRootDrop}
    >
      {/* 根文件夹 */}
      {rootFolders.map(folder => renderFolder(folder))}
      
      {/* 根目录笔记 */}
      {rootNotes.map((note) => renderNote(note, 0, false))}
      
      {/* 根目录拖拽区域提示 */}
      {draggedNoteId && dragOverFolderId === null && (
        <div className="px-4 py-2 border-2 border-dashed border-blue-400 bg-blue-50 rounded-lg text-sm text-blue-600 text-center">
          拖到此处移动到根目录
        </div>
      )}
    </div>
  );
}

