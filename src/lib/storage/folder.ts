/**
 * 文件夹和笔记存储管理
 */

import { Folder, Note } from '@/types/folder';

const FOLDERS_KEY = 'learning_garden_folders';
const NOTES_KEY = 'notes'; // 保持兼容性

/**
 * 获取所有文件夹
 */
export function getAllFolders(): Folder[] {
  if (typeof window === 'undefined') return [];
  try {
    const folders = localStorage.getItem(FOLDERS_KEY);
    return folders ? JSON.parse(folders) : [];
  } catch {
    return [];
  }
}

/**
 * 保存所有文件夹
 */
export function saveFolders(folders: Folder[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
    window.dispatchEvent(new Event('foldersUpdated'));
  } catch (error) {
    console.error('保存文件夹失败:', error);
  }
}

/**
 * 获取所有笔记
 */
export function getAllNotes(): Note[] {
  if (typeof window === 'undefined') return [];
  try {
    const notes = localStorage.getItem(NOTES_KEY);
    return notes ? JSON.parse(notes) : [];
  } catch {
    return [];
  }
}

/**
 * 保存所有笔记
 */
export function saveNotes(notes: Note[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    window.dispatchEvent(new Event('notesUpdated'));
  } catch (error) {
    console.error('保存笔记失败:', error);
  }
}

/**
 * 创建文件夹
 */
export function createFolder(name: string, parentId?: string): Folder {
  const folders = getAllFolders();
  const now = new Date().toISOString();
  const newFolder: Folder = {
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    name: name.trim() || '未命名文件夹',
    createdAt: now,
    updatedAt: now,
    parentId,
  };
  folders.push(newFolder);
  saveFolders(folders);
  return newFolder;
}

/**
 * 更新文件夹
 */
export function updateFolder(folderId: string, updates: Partial<Folder>): boolean {
  const folders = getAllFolders();
  const index = folders.findIndex(f => f.id === folderId);
  if (index === -1) return false;
  
  folders[index] = {
    ...folders[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  saveFolders(folders);
  return true;
}

/**
 * 删除文件夹
 * @param folderId 要删除的文件夹ID
 * @param moveNotesToRoot 是否将文件夹内的笔记移动到根目录（默认为true）
 */
export function deleteFolder(folderId: string, moveNotesToRoot: boolean = true): boolean {
  const folders = getAllFolders();
  const notes = getAllNotes();
  
  // 检查是否有子文件夹
  const hasChildren = folders.some(f => f.parentId === folderId);
  if (hasChildren) {
    return false; // 不能删除有子文件夹的文件夹，需要先删除或移动子文件夹
  }
  
  // 如果允许移动笔记，将文件夹内的笔记移动到根目录
  if (moveNotesToRoot) {
    const folderNotes = notes.filter(n => n.folderId === folderId);
    folderNotes.forEach(note => {
      moveNoteToFolder(note.id, undefined);
    });
  } else {
    // 如果不允许移动笔记，检查是否有笔记
    const hasNotes = notes.some(n => n.folderId === folderId);
    if (hasNotes) {
      return false; // 不能删除有笔记的文件夹
    }
  }
  
  // 删除文件夹
  const index = folders.findIndex(f => f.id === folderId);
  if (index === -1) return false;
  
  folders.splice(index, 1);
  saveFolders(folders);
  return true;
}

/**
 * 移动笔记到文件夹
 */
export function moveNoteToFolder(noteId: string, folderId?: string): boolean {
  const notes = getAllNotes();
  const index = notes.findIndex(n => n.id === noteId);
  if (index === -1) return false;
  
  notes[index] = {
    ...notes[index],
    folderId,
    updatedAt: new Date().toISOString(),
  };
  saveNotes(notes);
  return true;
}

/**
 * 移动文件夹（修改父文件夹）
 */
export function moveFolder(folderId: string, parentId?: string): boolean {
  // 防止循环引用
  if (parentId === folderId) return false;
  
  // 检查是否会形成循环
  let currentParentId = parentId;
  while (currentParentId) {
    if (currentParentId === folderId) return false;
    const folders = getAllFolders();
    const parentFolder = folders.find(f => f.id === currentParentId);
    if (!parentFolder) break;
    currentParentId = parentFolder.parentId;
  }
  
  return updateFolder(folderId, { parentId });
}

/**
 * 获取文件夹树结构
 */
export function getFolderTree(parentId?: string): Folder[] {
  const folders = getAllFolders();
  return folders.filter(f => f.parentId === parentId).sort((a, b) => 
    a.name.localeCompare(b.name)
  );
}

/**
 * 获取文件夹内的笔记
 */
export function getNotesInFolder(folderId?: string): Note[] {
  const notes = getAllNotes();
  return notes.filter(n => n.folderId === folderId).sort((a, b) =>
    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

/**
 * 获取根目录的笔记（没有folderId的笔记）
 */
export function getRootNotes(): Note[] {
  return getNotesInFolder(undefined);
}

/**
 * 删除笔记
 */
export function deleteNote(noteId: string): boolean {
  const notes = getAllNotes();
  const index = notes.findIndex(n => n.id === noteId);
  if (index === -1) return false;
  
  notes.splice(index, 1);
  saveNotes(notes);
  return true;
}

