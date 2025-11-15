export interface Article {
  id: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  coverImage?: string;
  tags: string[];
  category: string;
  createdAt: Date;
  updatedAt: Date;
  publishedAt?: Date;
  status: 'draft' | 'published';
  readTime: number;
  wordCount: number;
  isSpecialDay?: boolean;
  studyDuration?: number;
}

export interface ArticleFrontMatter {
  title: string;
  date: string;
  tags: string[];
  category: string;
  coverImage?: string;
  excerpt?: string;
  studyDuration?: number;
}

export interface ArticleMetadata {
  slug: string;
  frontMatter: ArticleFrontMatter;
  content: string;
}

