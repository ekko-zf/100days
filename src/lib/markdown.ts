import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { Article } from '@/types';

const articlesDirectory = path.join(process.cwd(), 'content/articles');

export function getAllArticles(): Article[] {
  // 确保目录存在
  if (!fs.existsSync(articlesDirectory)) {
    fs.mkdirSync(articlesDirectory, { recursive: true });
    return [];
  }

  const fileNames = fs.readdirSync(articlesDirectory);

  const articles = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(articlesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      const { data, content } = matter(fileContents);
      const { minutes } = readingTime(content);

      return {
        id: slug,
        slug,
        title: data.title || '无标题',
        content,
        excerpt: data.excerpt || content.slice(0, 150),
        coverImage: data.coverImage,
        tags: data.tags || [],
        category: data.category || '未分类',
        createdAt: new Date(data.date || Date.now()),
        updatedAt: new Date(data.date || Date.now()),
        publishedAt: new Date(data.date || Date.now()),
        status: 'published' as const,
        readTime: Math.ceil(minutes),
        wordCount: content.length,
        studyDuration: data.studyDuration,
      } as Article;
    })
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  return articles;
}

export function getArticleBySlug(slug: string): Article | null {
  try {
    const fullPath = path.join(articlesDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    const { minutes } = readingTime(content);

    return {
      id: slug,
      slug,
      title: data.title || '无标题',
      content,
      excerpt: data.excerpt || content.slice(0, 150),
      coverImage: data.coverImage,
      tags: data.tags || [],
      category: data.category || '未分类',
      createdAt: new Date(data.date || Date.now()),
      updatedAt: new Date(data.date || Date.now()),
      publishedAt: new Date(data.date || Date.now()),
      status: 'published' as const,
      readTime: Math.ceil(minutes),
      wordCount: content.length,
      studyDuration: data.studyDuration,
    } as Article;
  } catch (error) {
    return null;
  }
}

export function getAllTags(): string[] {
  const articles = getAllArticles();
  const tagsSet = new Set<string>();

  articles.forEach((article) => {
    article.tags.forEach((tag) => tagsSet.add(tag));
  });

  return Array.from(tagsSet).sort();
}

export function getArticlesByTag(tag: string): Article[] {
  const articles = getAllArticles();
  return articles.filter((article) => article.tags.includes(tag));
}

export function getArticlesByCategory(category: string): Article[] {
  const articles = getAllArticles();
  return articles.filter((article) => article.category === category);
}

