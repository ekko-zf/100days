/**
 * 文件夹和笔记类型定义
 */

export interface Folder {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  parentId?: string; // 支持嵌套文件夹
}

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  folderId?: string; // 所属文件夹ID，undefined表示在根目录
}

