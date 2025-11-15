'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatRelativeTime } from '@/lib/utils/date';
import { Article } from '@/types';
import { motion } from 'framer-motion';

interface RecentArticlesProps {
  articles: Article[];
}

export function RecentArticles({ articles }: RecentArticlesProps) {
  return (
    <div className="mb-8">
      <h2 className="mb-6 text-3xl font-bold text-gray-800">最新笔记</h2>
      <div className="space-y-4">
        {articles.slice(0, 5).map((article, index) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Link href={`/articles/${article.slug}`}>
              <Card className="p-6 transition-all hover:-translate-y-1 hover:shadow-xl bg-white border-2 border-gray-100 hover:border-pink-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="mb-2 text-xl font-bold text-gray-800 hover:text-pink-500 transition-colors">
                      {article.title}
                    </h3>
                    <p className="mb-4 text-gray-600 line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {article.tags.slice(0, 3).map((tag) => (
                        <Badge 
                          key={tag} 
                          className="bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700 border-pink-200 hover:from-pink-200 hover:to-purple-200"
                        >
                          {tag}
                        </Badge>
                      ))}
                      <span className="text-sm text-gray-500">
                        📅 {formatRelativeTime(article.createdAt)}
                      </span>
                      <span className="text-sm text-gray-500">
                        ⏱️ {article.readTime}分钟阅读
                      </span>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="ml-4 text-pink-500 hover:bg-pink-50 hover:text-pink-600"
                  >
                    查看 →
                  </Button>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Button 
          variant="outline" 
          asChild
          className="border-2 border-pink-300 text-pink-600 hover:bg-pink-50 hover:border-pink-400"
        >
          <Link href="/articles">
            查看全部 {articles.length} 篇笔记 →
          </Link>
        </Button>
      </div>
    </div>
  );
}
