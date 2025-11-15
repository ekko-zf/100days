'use client';

import { useState } from 'react';
import { Editor } from '@tiptap/react';
import { formatTextToMarkdown } from '@/lib/formatAssistant/textFormatter';
import { marked } from 'marked';
import { Sparkles, X, Wand2, Loader2, Zap, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FormatOptimizerProps {
  editor: Editor;
  onOptimize: () => void;
}

export function FormatOptimizer({ editor, onOptimize }: FormatOptimizerProps) {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizeMethod, setOptimizeMethod] = useState<'basic' | 'ai'>('ai');
  const [error, setError] = useState<string | null>(null);
  const [optimizeResult, setOptimizeResult] = useState<{
    success: boolean;
    method: 'ai' | 'basic';
    provider?: string;
    message: string;
  } | null>(null);

  const handleBasicOptimize = async () => {
    if (!editor) return;

    const text = editor.getText();
    if (!text.trim()) {
      alert('编辑器内容为空');
      return;
    }

    try {
      const formatted = formatTextToMarkdown(text);
      const html = marked.parse(formatted) as string;
      if (editor && html) {
        editor.commands.setContent(html, { emitUpdate: false });
        setTimeout(() => {
          editor.commands.focus();
        }, 100);
      }
      setOptimizeResult({
        success: true,
        method: 'basic',
        message: '基础格式化完成，内容已自动应用',
      });
      setTimeout(() => {
        setOptimizeResult(null);
      }, 3000);
    } catch (error) {
      console.error('格式化失败:', error);
      alert('格式化失败，请重试');
    }
  };

  const handleAIOptimize = async () => {
    if (!editor) return;

    const text = editor.getText();
    if (!text.trim()) {
      alert('编辑器内容为空');
      return;
    }

    setIsOptimizing(true);
    setError(null);
    setOptimizeResult(null);

    try {
      const response = await fetch('/api/optimize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content: text }),
      });

      const data = await response.json();
      console.log('API 返回数据:', data); // 调试信息

      if (!response.ok) {
        // API 返回错误
        const errorMsg = data.error || '优化失败';
        console.error('API 错误:', errorMsg);
        setError(errorMsg);
        setOptimizeResult({
          success: false,
          method: 'basic',
          message: `AI 优化失败：${errorMsg}，已降级使用基础格式化`,
        });
        
        // 失败时使用基础格式化作为后备
        try {
          const formatted = formatTextToMarkdown(text);
          const html = marked.parse(formatted) as string;
          if (editor && html) {
            editor.commands.setContent(html, { emitUpdate: false });
            setTimeout(() => {
              editor.commands.focus();
            }, 100);
          }
        } catch (fallbackError) {
          console.error('基础格式化也失败:', fallbackError);
        }
        return;
      }

      // 处理优化结果
      if (data.optimized) {
        console.log('优化后的内容:', data.optimized);
        
        // 将 Markdown 转换为 HTML
        let html: string;
        try {
          html = marked.parse(data.optimized) as string;
          console.log('转换后的 HTML:', html);
        } catch (parseError) {
          console.error('Markdown 解析失败:', parseError);
          // 如果解析失败，直接使用优化后的内容
          html = data.optimized;
        }
        
        // 应用到编辑器
        if (editor && html) {
          console.log('正在设置编辑器内容...');
          editor.commands.setContent(html, { emitUpdate: false });
          console.log('编辑器内容已更新');
          
          // 确保编辑器获得焦点
          setTimeout(() => {
            editor.commands.focus();
          }, 100);
        }
        
        // 显示优化结果信息
        const providerName = data.provider === 'qwen' ? '通义千问' : 
                            data.provider === 'zhipu' ? '智谱 AI' : 
                            data.provider === 'groq' ? 'Groq' : 'AI';
        
        const resultMessage = data.method === 'ai' 
          ? `✨ ${providerName} AI 优化成功！内容已自动应用到编辑器`
          : '已使用基础格式化，内容已自动应用';
        
        console.log('设置优化结果:', { success: data.method === 'ai', method: data.method, provider: data.provider, message: resultMessage });
        
        setOptimizeResult({
          success: data.method === 'ai',
          method: data.method === 'ai' ? 'ai' : 'basic',
          provider: data.provider,
          message: resultMessage,
        });
        
        // 成功提示 8 秒后清除，失败提示不自动清除
        if (data.method === 'ai') {
          setTimeout(() => {
            setOptimizeResult(null);
          }, 8000);
        }
        
        // 不调用 onOptimize，保持面板打开让用户看到结果
      } else {
        // 如果没有返回优化结果，使用基础格式化
        console.warn('未返回优化结果，使用基础格式化');
        const formatted = formatTextToMarkdown(text);
        const html = marked.parse(formatted) as string;
        if (editor && html) {
          editor.commands.setContent(html, { emitUpdate: false });
          setTimeout(() => {
            editor.commands.focus();
          }, 100);
        }
        setOptimizeResult({
          success: false,
          method: 'basic',
          message: '未返回优化结果，已使用基础格式化，内容已自动应用',
        });
        // 保持面板打开
      }
    } catch (error: any) {
      console.error('AI 优化失败:', error);
      const errorMsg = error.message || '网络错误，请检查网络连接';
      setError(errorMsg);
      setOptimizeResult({
        success: false,
        method: 'basic',
        message: `AI 优化失败：${errorMsg}，已降级使用基础格式化`,
      });
      
      // 失败时使用基础格式化作为后备
      try {
        const formatted = formatTextToMarkdown(text);
        const html = marked.parse(formatted) as string;
        if (editor && html) {
          editor.commands.setContent(html, { emitUpdate: false });
          setTimeout(() => {
            editor.commands.focus();
          }, 100);
        }
        // 保持面板打开，让用户看到错误信息
      } catch (fallbackError) {
        console.error('基础格式化也失败:', fallbackError);
        setError('基础格式化也失败，请重试');
      }
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleOptimize = () => {
    if (optimizeMethod === 'ai') {
      handleAIOptimize();
    } else {
      handleBasicOptimize();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200/60 shadow-lg"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">AI 格式优化</h3>
            <p className="text-xs text-gray-500 mt-0.5">智能整理并美化文档格式</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onOptimize}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </motion.button>
      </div>

      {/* 优化方式选择 */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs text-gray-600 font-medium">优化方式：</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setOptimizeMethod('ai')}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              optimizeMethod === 'ai'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div className="flex items-center justify-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              AI 智能优化
            </div>
          </button>
          <button
            onClick={() => setOptimizeMethod('basic')}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              optimizeMethod === 'basic'
                ? 'bg-gray-900 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div className="flex items-center justify-center gap-1.5">
              <Wand2 className="w-3.5 h-3.5" />
              基础格式化
            </div>
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-4 leading-relaxed">
        {optimizeMethod === 'ai' 
          ? '✨ AI 将智能识别内容结构，优化排版。支持通义千问、智谱AI等国产AI（国内访问快）。未配置时将自动使用基础格式化'
          : '自动识别标题、列表、段落等格式，让笔记更美观易读'}
      </p>

      {/* 优化结果提示 */}
      {optimizeResult && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className={`mb-4 p-4 rounded-lg text-sm border-2 ${
            optimizeResult.success
              ? 'bg-green-50 border-green-300 text-green-900'
              : 'bg-amber-50 border-amber-300 text-amber-900'
          }`}
        >
          <div className="flex items-start gap-3">
            {optimizeResult.success ? (
              <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0 text-green-600" />
            ) : (
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-amber-600" />
            )}
            <div className="flex-1">
              <p className="font-semibold text-base">{optimizeResult.message}</p>
              {optimizeResult.success && optimizeResult.provider && (
                <p className="text-xs mt-1.5 opacity-70">
                  使用的服务：{optimizeResult.provider === 'qwen' ? '通义千问' : 
                             optimizeResult.provider === 'zhipu' ? '智谱 AI' : 
                             optimizeResult.provider === 'groq' ? 'Groq' : 'AI'}
                </p>
              )}
              {!optimizeResult.success && (
                <p className="text-xs mt-1.5 opacity-70">
                  已自动使用基础格式化功能
                </p>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* 错误提示 */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mb-4 p-4 bg-red-50 border-2 border-red-300 rounded-lg text-sm text-red-900"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-red-600" />
            <div>
              <p className="font-semibold text-base">错误信息：</p>
              <p className="mt-1.5">{error}</p>
            </div>
          </div>
        </motion.div>
      )}

      <motion.button
        whileHover={!isOptimizing ? { scale: 1.02 } : {}}
        whileTap={!isOptimizing ? { scale: 0.98 } : {}}
        onClick={handleOptimize}
        disabled={isOptimizing}
        className={`w-full px-5 py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 font-semibold text-sm ${
          isOptimizing
            ? 'bg-gray-400 cursor-not-allowed'
            : optimizeMethod === 'ai'
            ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 text-white hover:shadow-lg hover:shadow-purple-500/30'
            : 'bg-gradient-to-r from-gray-900 to-gray-800 text-white hover:shadow-lg hover:shadow-gray-900/20'
        }`}
      >
        {isOptimizing ? (
          <>
            <Loader2 className="w-4.5 h-4.5 animate-spin" />
            AI 正在优化中...
          </>
        ) : (
          <>
            {optimizeMethod === 'ai' ? (
              <Zap className="w-4.5 h-4.5" />
            ) : (
              <Wand2 className="w-4.5 h-4.5" />
            )}
            {optimizeMethod === 'ai' ? 'AI 智能优化' : '一键优化格式'}
          </>
        )}
      </motion.button>
    </motion.div>
  );
}
