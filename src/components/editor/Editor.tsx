'use client';

import { useState, useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import CharacterCount from '@tiptap/extension-character-count';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import { createLowlight } from 'lowlight';
import { EditorToolbar } from './EditorToolbar';
import { EditorPreview } from './EditorPreview';
import { FormatAssistant } from './FormatAssistant';
import { useEditorStore } from '@/store/editorStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Save, Eye, Edit, X } from 'lucide-react';

type ViewMode = 'split' | 'edit' | 'preview';

export function Editor() {
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [showAssistant, setShowAssistant] = useState(false);
  const { title, tags, category, setTitle, setTags, setCategory, reset } = useEditorStore();

  // 创建 lowlight 实例
  const lowlight = createLowlight();

  const editor = useEditor({
    immediatelyRender: false, // 修复 SSR hydration 问题
    extensions: [
      StarterKit.configure({
        codeBlock: false,
      }),
      Placeholder.configure({
        placeholder: '开始写下你的学习笔记吧... 💭',
      }),
      CharacterCount,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-primary-500 hover:underline',
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'max-w-full rounded-lg',
        },
      }),
      CodeBlockLowlight.configure({
        lowlight,
        defaultLanguage: 'javascript',
      }),
    ],
    content: '',
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none focus:outline-none min-h-[500px] p-6',
      },
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      useEditorStore.getState().setContent(html);
    },
  });

  const handleSave = useCallback(() => {
    if (!editor || !title.trim()) {
      alert('请先输入标题');
      return;
    }

    const content = editor.getHTML();
    const article = {
      title,
      content,
      tags,
      category,
      createdAt: new Date().toISOString(),
    };

    // 保存到 localStorage（临时方案）
    const articles = JSON.parse(localStorage.getItem('articles') || '[]');
    articles.push({
      ...article,
      id: Date.now().toString(),
      slug: title.toLowerCase().replace(/\s+/g, '-'),
    });
    localStorage.setItem('articles', JSON.stringify(articles));

    alert('保存成功！');
    reset();
    editor.commands.clearContent();
  }, [editor, title, tags, category, reset]);

  const handleAddTag = (tag: string) => {
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag]);
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  if (!editor) {
    return <div className="flex items-center justify-center h-screen">加载中...</div>;
  }

  const content = editor.getHTML();

  return (
    <div className="container mx-auto max-w-7xl px-4 py-6">
      {/* 顶部工具栏 */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex-1">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="输入文章标题..."
            className="text-2xl font-bold border-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAssistant(!showAssistant)}
            className="bg-white/80 backdrop-blur-sm"
          >
            🤖 智能助手
          </Button>
          <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm rounded-lg p-1 border">
            <Button
              variant={viewMode === 'edit' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('edit')}
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'split' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('split')}
            >
              <Eye className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'preview' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('preview')}
            >
              <Eye className="w-4 h-4" />
            </Button>
          </div>
          <Button onClick={handleSave} className="bg-gradient-to-r from-primary-400 to-secondary-400">
            <Save className="w-4 h-4 mr-2" />
            保存
          </Button>
        </div>
      </div>

      {/* 标签和分类 */}
      <div className="mb-4 flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">标签：</span>
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="cursor-pointer">
              {tag}
              <X
                className="w-3 h-3 ml-1"
                onClick={() => handleRemoveTag(tag)}
              />
            </Badge>
          ))}
          <Input
            placeholder="添加标签..."
            className="w-24 h-7 text-xs"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleAddTag(e.currentTarget.value);
                e.currentTarget.value = '';
              }
            }}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">分类：</span>
          <Input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-32 h-7 text-xs"
          />
        </div>
      </div>

      {/* 智能助手面板 */}
      {showAssistant && (
        <div className="mb-4">
          <FormatAssistant editor={editor} />
        </div>
      )}

      {/* 编辑器区域 */}
      <div className="grid gap-4" style={{
        gridTemplateColumns: viewMode === 'split' ? '1fr 1fr' : '1fr',
      }}>
        {/* 编辑区域 */}
        {(viewMode === 'edit' || viewMode === 'split') && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <EditorToolbar editor={editor} />
            <div className="border-t border-gray-200">
              <EditorContent editor={editor} />
            </div>
            <div className="px-4 py-2 bg-gray-50 text-xs text-gray-500 flex justify-between">
              <span>
                字数: {editor.storage.characterCount?.characters() || 0}
              </span>
              <span>
                行数: {editor.storage.characterCount?.words() || 0}
              </span>
            </div>
          </div>
        )}

        {/* 预览区域 */}
        {(viewMode === 'preview' || viewMode === 'split') && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="px-4 py-2 bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
              预览
            </div>
            <div className="p-6 prose prose-lg max-w-none">
              <EditorPreview content={content} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

