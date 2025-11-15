'use client';

interface EditorPreviewProps {
  content: string;
}

export function EditorPreview({ content }: EditorPreviewProps) {
  // 直接渲染 HTML 内容（TipTap 输出的是 HTML）
  return (
    <div
      className="prose prose-lg max-w-none"
      dangerouslySetInnerHTML={{ __html: content }}
      style={{
        // 确保样式正确
        lineHeight: '1.75',
      }}
    />
  );
}

