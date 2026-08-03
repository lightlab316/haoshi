export type ActivityType = '學習與能力' | '升學與生涯' | '交流與陪伴' | '青年參與';

export type ActivityStatus = '開放報名' | '即將額滿' | '報名截止' | '活動結束';

export interface FormField {
  id: string;
  label: string;
  type: 'text' | 'select' | 'textarea' | 'checkbox';
  options?: string[];
  required: boolean;
}

export interface FeedbackSubmission {
  id: string;
  activityId: string;
  activityTitle: string;
  name: string;
  email: string;
  submitDate: string;
  data: Record<string, any>;
}

export interface ActivityFAQ {
  question: string;
  answer: string;
}

export interface Activity {
  id: string;
  title: string;
  coverImage: string;
  date: string;
  time: string;
  location: string;
  format: string; // e.g. 實體工作坊, 線上講座
  targetAudience: string;
  fee: string;
  capacity: number;
  deadline: string;
  status: ActivityStatus;
  type: ActivityType;
  purpose: string;
  benefits: string[];
  schedule: { time: string; description: string }[];
  speakers: { name: string; title: string; bio: string }[];
  notes: string[];
  embedFormUrl?: string;
  faqs?: ActivityFAQ[];
  galleryImages?: string[];
  isFeatured?: boolean;
  isHomepageRecommended?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoOgImage?: string;
  seoSlug?: string;
}

export interface Review {
  id: string;
  activityId: string;
  activityTitle: string;
  date: string;
  location: string;
  purpose: string;
  content: string;
  participantCount: number;
  images: string[];
  feedbacks: { author: string; content: string }[];
  results: string[];
  storyContent?: string;
  nextActivityId?: string;
  videos?: string[];
  isHomepageRecommended?: boolean;
}

export interface Story {
  id: string;
  title: string;
  coverImage: string;
  author: string;
  schoolGrade?: string;
  authorType: '真名' | '暱稱' | '匿名';
  role: '參與者' | '志工' | '學長姐';
  quote: string; // 一句引言
  summary: string;
  background?: string; // 背景
  participatedActivity?: string; // 參與活動
  biggestGain?: string; // 最大的收穫
  currentChange?: string; // 現在的改變
  quoteToHighSchoolers?: string; // 一句送給高中生的話
  content: string;
  isHomepageRecommended?: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export type ResourceCategory = 
  | '升學與科系探索'
  | '學習歷程'
  | 'Canva與簡報'
  | 'AI工具'
  | '時間管理'
  | '學習方法'
  | '活動教材'
  | string;

export type ResourceType = '文章' | 'PDF' | 'Canva模板' | 'Google Drive' | '影片' | '外部網站';

export interface Resource {
  id: string;
  title: string;
  category: ResourceCategory;
  resourceType?: ResourceType;
  summary: string; // 一句摘要
  description?: string;
  coverImage?: string;
  readTime: string; // e.g. "5 分鐘"
  publishDate: string; // e.g. "2026.08.01"
  link?: string;
  intro?: string; // 前言
  keyTakeaways?: string[]; // 重點整理
  content?: string; // 內文 (Markdown or Notion rich format)
  extendedReadingIds?: string[]; // 延伸閱讀 ID
  relatedActivityIds?: string[]; // 相關活動 ID
  author?: string;
  tags?: string[];
  isFeatured?: boolean;
  isHomepageRecommended?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoOgImage?: string;
  seoSlug?: string;
  seoIndex?: boolean;
  seoCanonical?: string;
}

export interface HomepageBlock {
  id: string;
  name: string;
  key: string;
  enabled: boolean;
  order: number;
}

export interface HomepageConfig {
  logoImageUrl?: string;
  heroBadge: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  primaryBtnText: string;
  primaryBtnUrl: string;
  secondaryBtnText: string;
  secondaryBtnUrl: string;
  heroImage: string;
  blocks: HomepageBlock[];
}

export interface Registration {
  id: string;
  activityId: string;
  activityTitle: string;
  name: string;
  schoolGrade: string;
  email: string;
  phone: string;
  submitDate: string;
  status: '待審核' | '已錄取' | '未錄取';
  notificationSent: boolean;
  attendance: '待確認' | '已出席' | '缺席';
  note: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  type: 'resource' | 'activity' | 'general';
  description?: string;
}

export interface TagItem {
  id: string;
  name: string;
  color?: string;
}

export interface MediaItem {
  id: string;
  title: string;
  url: string;
  category: 'Activity' | 'Homepage' | 'Article' | 'Story' | 'Banner' | string;
  uploadDate: string;
  size?: string;
  altText?: string;
}

export interface SEOSetting {
  pageKey: string;
  pageName: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  slug: string;
  index: boolean;
  canonicalUrl: string;
}

export type UserRole = 'Super Admin' | 'Editor' | 'Volunteer';


