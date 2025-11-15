import { NextRequest, NextResponse } from 'next/server';
import { formatTextToMarkdown } from '@/lib/formatAssistant/textFormatter';

const SYSTEM_PROMPT = `你是一个专业的文档格式优化助手。请将用户提供的文本内容整理成美观、易读的 Markdown 格式。

要求：
1. 识别并正确格式化标题（使用 #、##、### 等）
2. 识别列表并格式化为有序或无序列表
3. 识别代码块并正确格式化
4. 识别引用并格式化为引用块
5. 合理添加空行，让文档更有层次感
6. 保持原文意思不变，只优化格式
7. 如果内容本身就是 Markdown，则优化其格式和排版
8. 确保输出是纯 Markdown 格式，不要添加额外的说明文字

直接返回优化后的 Markdown 内容，不要添加任何解释。`;

// 调用通义千问 API（阿里云）
async function callQwenAPI(content: string, apiKey: string) {
  const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
      'X-DashScope-SSE': 'disable',
    },
    body: JSON.stringify({
      model: 'qwen-turbo', // 通义千问 Turbo 模型，速度快且免费
      input: {
        messages: [
          {
            role: 'system',
            content: SYSTEM_PROMPT,
          },
          {
            role: 'user',
            content: content,
          },
        ],
      },
      parameters: {
        temperature: 0.3,
        max_tokens: 2000,
        result_format: 'message',
      },
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || error.code || '通义千问 API 调用失败');
  }

  const data = await response.json();
  // 通义千问返回格式：data.output.choices[0].message.content
  return data.output?.choices?.[0]?.message?.content || data.output?.text || content;
}

// 调用智谱 AI API
async function callZhipuAPI(content: string, apiKey: string) {
  const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'glm-4-flash', // 智谱 AI 快速模型
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPT,
        },
        {
          role: 'user',
          content: content,
        },
      ],
      temperature: 0.3,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || '智谱 AI API 调用失败');
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || content;
}

// 调用 Groq API（备用）
async function callGroqAPI(content: string, apiKey: string) {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPT,
        },
        {
          role: 'user',
          content: content,
        },
      ],
      temperature: 0.3,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || 'Groq API 调用失败');
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || content;
}

export async function POST(request: NextRequest) {
  let content: string = '';
  
  try {
    const body = await request.json();
    content = body.content;

    if (!content || !content.trim()) {
      return NextResponse.json(
        { error: '内容不能为空' },
        { status: 400 }
      );
    }

    // 优先使用国产 AI（国内访问快）
    // 1. 通义千问（阿里云）- 推荐
    const qwenApiKey = process.env.QWEN_API_KEY;
    if (qwenApiKey) {
      try {
        const optimized = await callQwenAPI(content, qwenApiKey);
        return NextResponse.json({
          optimized,
          method: 'ai',
          provider: 'qwen',
          message: '通义千问优化完成',
        });
      } catch (error: any) {
        console.error('通义千问失败:', error);
        // 继续尝试其他 API
      }
    }

    // 2. 智谱 AI
    const zhipuApiKey = process.env.ZHIPU_API_KEY;
    if (zhipuApiKey) {
      try {
        const optimized = await callZhipuAPI(content, zhipuApiKey);
        return NextResponse.json({
          optimized,
          method: 'ai',
          provider: 'zhipu',
          message: '智谱 AI 优化完成',
        });
      } catch (error: any) {
        console.error('智谱 AI 失败:', error);
        // 继续尝试其他 API
      }
    }

    // 3. Groq（备用）
    const groqApiKey = process.env.GROQ_API_KEY;
    if (groqApiKey) {
      try {
        const optimized = await callGroqAPI(content, groqApiKey);
        return NextResponse.json({
          optimized,
          method: 'ai',
          provider: 'groq',
          message: 'Groq 优化完成',
        });
      } catch (error: any) {
        console.error('Groq 失败:', error);
      }
    }

    // 如果没有配置任何 API Key，使用基础格式化
    const formatted = formatTextToMarkdown(content);
    return NextResponse.json({
      optimized: formatted,
      method: 'basic',
      message: '未配置 AI API，已使用基础格式化',
    });
  } catch (error: any) {
    console.error('优化失败:', error);
    // 最终失败时，尝试使用基础格式化
    if (content) {
      try {
        const formatted = formatTextToMarkdown(content);
        return NextResponse.json({
          optimized: formatted,
          method: 'basic',
          message: '已使用基础格式化',
        });
      } catch (fallbackError) {
        // 基础格式化也失败，返回错误
      }
    }
    
    return NextResponse.json(
      { 
        error: error.message || '优化失败，请重试',
        fallback: true,
      },
      { status: 500 }
    );
  }
}

