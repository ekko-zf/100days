/**
 * 智能格式助手 - 文本格式化核心逻辑
 * 将普通文本转换为格式化的 Markdown
 */

export interface FormatRule {
  pattern: RegExp;
  replacement: string;
  priority: number;
}

/**
 * 检测并转换标题
 */
function detectHeadings(text: string): string {
  const lines = text.split('\n');
  return lines
    .map((line) => {
      const trimmed = line.trim();
      
      // 检测数字开头的标题（如：1. 标题、一、标题）
      if (/^[0-9一二三四五六七八九十]+[\.、]\s*(.+)$/.test(trimmed)) {
        const match = trimmed.match(/^[0-9一二三四五六七八九十]+[\.、]\s*(.+)$/);
        if (match) {
          return `## ${match[1]}`;
        }
      }
      
      // 检测加粗文本作为标题
      if (/^\*\*(.+?)\*\*$/.test(trimmed) && trimmed.length < 50) {
        const match = trimmed.match(/^\*\*(.+?)\*\*$/);
        if (match) {
          return `## ${match[1]}`;
        }
      }
      
      // 检测全大写或特殊格式的标题
      if (
        trimmed.length > 0 &&
        trimmed.length < 50 &&
        /^[A-Z\u4e00-\u9fa5]+$/.test(trimmed) &&
        !trimmed.includes('。') &&
        !trimmed.includes('，')
      ) {
        return `## ${trimmed}`;
      }
      
      return line;
    })
    .join('\n');
}

/**
 * 检测并转换列表
 */
function detectLists(text: string): string {
  const lines = text.split('\n');
  let inList = false;
  
  return lines
    .map((line, index) => {
      const trimmed = line.trim();
      
      // 检测有序列表（数字开头）
      if (/^[0-9]+[\.、]\s+(.+)$/.test(trimmed)) {
        const match = trimmed.match(/^[0-9]+[\.、]\s+(.+)$/);
        if (match) {
          inList = true;
          return `1. ${match[1]}`;
        }
      }
      
      // 检测无序列表（符号开头）
      if (/^[•·\-*]\s+(.+)$/.test(trimmed)) {
        const match = trimmed.match(/^[•·\-*]\s+(.+)$/);
        if (match) {
          inList = true;
          return `- ${match[1]}`;
        }
      }
      
      // 检测中文列表标记
      if (/^[（(][0-9一二三四五六七八九十]+[）)]\s+(.+)$/.test(trimmed)) {
        const match = trimmed.match(/^[（(][0-9一二三四五六七八九十]+[）)]\s+(.+)$/);
        if (match) {
          inList = true;
          return `- ${match[1]}`;
        }
      }
      
      // 如果上一行是列表，当前行不是列表，添加空行
      if (inList && trimmed && !/^[0-9•·\-*（(]/.test(trimmed)) {
        inList = false;
        return '\n' + line;
      }
      
      inList = false;
      return line;
    })
    .join('\n');
}

/**
 * 检测并转换代码块
 */
function detectCodeBlocks(text: string): string {
  // 检测已存在的代码块标记
  if (text.includes('```')) {
    return text;
  }
  
  // 检测可能的代码块（包含代码关键词）
  const codeKeywords = [
    'function',
    'const',
    'let',
    'var',
    'class',
    'import',
    'export',
    'return',
    'if',
    'else',
    'for',
    'while',
  ];
  
  const lines = text.split('\n');
  let inCodeBlock = false;
  let codeBlockStart = -1;
  
  return lines
    .map((line, index) => {
      const trimmed = line.trim();
      const hasCodeKeyword = codeKeywords.some((keyword) =>
        trimmed.includes(keyword)
      );
      
      if (hasCodeKeyword && !inCodeBlock) {
        inCodeBlock = true;
        codeBlockStart = index;
        return '```javascript\n' + line;
      }
      
      if (inCodeBlock) {
        // 如果遇到空行且下一行不是代码，结束代码块
        if (trimmed === '' && index < lines.length - 1) {
          const nextLine = lines[index + 1]?.trim() || '';
          if (!codeKeywords.some((k) => nextLine.includes(k))) {
            inCodeBlock = false;
            return '```\n' + line;
          }
        }
        
        // 如果遇到明显的非代码内容，结束代码块
        if (
          trimmed &&
          !hasCodeKeyword &&
          (trimmed.includes('。') ||
            trimmed.includes('，') ||
            trimmed.length > 100)
        ) {
          inCodeBlock = false;
          return '```\n' + line;
        }
      }
      
      return line;
    })
    .join('\n');
}

/**
 * 美化段落和空行
 */
function beautifyParagraphs(text: string): string {
  // 移除多余的空行（超过2个连续空行）
  let result = text.replace(/\n{3,}/g, '\n\n');
  
  // 确保段落之间有适当的空行
  const lines = result.split('\n');
  const processed: string[] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const nextLine = lines[i + 1];
    const prevLine = lines[i - 1];
    
    // 如果是标题，前后添加空行
    if (line.startsWith('#')) {
      if (prevLine && prevLine.trim() !== '') {
        processed.push('');
      }
      processed.push(line);
      if (nextLine && nextLine.trim() !== '' && !nextLine.startsWith('#')) {
        processed.push('');
      }
      continue;
    }
    
    // 如果是列表项，确保前面有空行（如果不是列表的一部分）
    if (/^[-*•·]\s/.test(line) || /^[0-9]+\.\s/.test(line)) {
      if (
        prevLine &&
        prevLine.trim() !== '' &&
        !/^[-*•·]\s/.test(prevLine) &&
        !/^[0-9]+\.\s/.test(prevLine)
      ) {
        processed.push('');
      }
      processed.push(line);
      continue;
    }
    
    processed.push(line);
  }
  
  return processed.join('\n');
}

/**
 * 检测并转换引用
 */
function detectQuotes(text: string): string {
  const lines = text.split('\n');
  return lines
    .map((line) => {
      const trimmed = line.trim();
      
      // 检测引用标记（如：> 引用内容）
      if (trimmed.startsWith('>')) {
        return line;
      }
      
      // 检测可能的引用（以"、"等开头）
      if (/^["""''](.+)["""'']$/.test(trimmed) && trimmed.length < 100) {
        const match = trimmed.match(/^["""''](.+)["""'']$/);
        if (match) {
          return `> ${match[1]}`;
        }
      }
      
      return line;
    })
    .join('\n');
}

/**
 * 主格式化函数
 */
export function formatTextToMarkdown(text: string): string {
  if (!text || !text.trim()) {
    return text;
  }
  
  let result = text;
  
  // 1. 检测标题
  result = detectHeadings(result);
  
  // 2. 检测列表
  result = detectLists(result);
  
  // 3. 检测代码块
  result = detectCodeBlocks(result);
  
  // 4. 检测引用
  result = detectQuotes(result);
  
  // 5. 美化段落和空行
  result = beautifyParagraphs(result);
  
  // 6. 清理多余空行
  result = result.replace(/\n{3,}/g, '\n\n');
  
  // 7. 移除首尾空行
  result = result.trim();
  
  return result;
}

/**
 * 格式化示例
 */
export const formatExamples = {
  plainText: `今天学习了JavaScript
主要内容：
1. 变量声明
2. 函数定义
3. 对象操作

收获很大！`,
  
  markdown: `## 今天学习了JavaScript

主要内容：

1. 变量声明
2. 函数定义
3. 对象操作

收获很大！`,
};

