'use client';

import { useState } from 'react';
import { Editor } from '@tiptap/react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Wand2, Check } from 'lucide-react';
import { formatTextToMarkdown } from '@/lib/formatAssistant/textFormatter';
import { marked } from 'marked';

interface FormatAssistantProps {
  editor: Editor;
}

export function FormatAssistant({ editor }: FormatAssistantProps) {
  const [inputText, setInputText] = useState('');
  const [formattedText, setFormattedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFormat = () => {
    if (!inputText.trim()) {
      alert('请先输入要格式化的文本');
      return;
    }

    setIsProcessing(true);
    try {
      const formatted = formatTextToMarkdown(inputText);
      setFormattedText(formatted);
    } catch (error) {
      console.error('格式化失败:', error);
      alert('格式化失败，请重试');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleInsert = () => {
    if (formattedText) {
      // 将 Markdown 转换为 HTML 后插入
      try {
        const html = marked.parse(formattedText);
        editor.commands.insertContent(html as string);
        setInputText('');
        setFormattedText('');
      } catch (error) {
        console.error('转换失败:', error);
        alert('插入失败，请重试');
      }
    }
  };

  const handleQuickFormat = () => {
    const currentContent = editor.getText(); // 获取纯文本
    if (!currentContent.trim()) {
      alert('编辑器内容为空');
      return;
    }

    setIsProcessing(true);
    try {
      const formatted = formatTextToMarkdown(currentContent);
      // 将格式化后的 Markdown 转换为 HTML 并设置
      const htmlContent = marked.parse(formatted);
      editor.commands.setContent(htmlContent as string);
      alert('格式美化完成！✨');
    } catch (error) {
      console.error('格式化失败:', error);
      alert('格式化失败，请重试');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-200">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-primary-500" />
        <h3 className="font-semibold text-gray-800">智能格式助手</h3>
        <span className="text-xs text-gray-500 ml-auto">
          帮你把普通文本转换成漂亮的 Markdown 格式
        </span>
      </div>

      <div className="space-y-3">
        {/* 快速美化当前内容 */}
        <Button
          onClick={handleQuickFormat}
          disabled={isProcessing}
          className="w-full bg-gradient-to-r from-primary-400 to-secondary-400"
        >
          <Wand2 className="w-4 h-4 mr-2" />
          {isProcessing ? '处理中...' : '一键美化当前内容'}
        </Button>

        {/* 文本输入和转换 */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm text-gray-600 mb-2 block">输入原始文本</label>
            <Textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="粘贴你的笔记，比如：&#10;&#10;今天学习了JavaScript&#10;主要内容：&#10;1. 变量声明&#10;2. 函数定义&#10;3. 对象操作&#10;&#10;收获很大！"
              className="min-h-[120px] bg-white"
            />
            <Button
              onClick={handleFormat}
              disabled={isProcessing || !inputText.trim()}
              className="mt-2 w-full"
              variant="outline"
            >
              {isProcessing ? '转换中...' : '转换为 Markdown'}
            </Button>
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-2 block">格式化结果</label>
            <Textarea
              value={formattedText}
              readOnly
              className="min-h-[120px] bg-gray-50 font-mono text-sm"
              placeholder="转换后的 Markdown 会显示在这里..."
            />
            <Button
              onClick={handleInsert}
              disabled={!formattedText}
              className="mt-2 w-full bg-gradient-to-r from-primary-400 to-secondary-400"
            >
              <Check className="w-4 h-4 mr-2" />
              插入到编辑器
            </Button>
          </div>
        </div>

        {/* 使用提示 */}
        <div className="text-xs text-gray-500 bg-white/50 rounded p-2">
          💡 <strong>使用提示：</strong>
          <ul className="list-disc list-inside mt-1 space-y-0.5">
            <li>支持识别标题（以数字开头、加粗文本等）</li>
            <li>自动识别列表（数字、符号开头）</li>
            <li>智能添加空行和格式美化</li>
            <li>支持代码块识别（```包围的内容）</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

