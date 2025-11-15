export interface Analytics {
  totalArticles: number;
  totalWords: number;
  totalStudyTime: number;
  currentStreak: number;
  longestStreak: number;
  articlesThisWeek: number;
  articlesThisMonth: number;
  articlesThisYear: number;
  topTags: TagStats[];
  monthlyDistribution: MonthData[];
  weekdayDistribution: number[];
}

export interface TagStats {
  tag: string;
  count: number;
  percentage: number;
}

export interface MonthData {
  month: string;
  articleCount: number;
  wordCount: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  progress: number;
  target: number;
  category: 'writing' | 'streak' | 'special';
}

