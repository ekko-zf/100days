export interface Tag {
  id: string;
  name: string;
  slug: string;
  color: string;
  icon?: string;
  description?: string;
  articleCount: number;
  createdAt: Date;
}

