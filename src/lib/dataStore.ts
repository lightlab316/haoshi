import { Activity, Review, Story, Resource, HomepageConfig, Registration, CategoryItem, TagItem, MediaItem, SEOSetting, UserRole, FormField, FeedbackSubmission } from '../types';
import { activities as initialActivities, reviews as initialReviews, stories as initialStories, resources as initialResources } from '../data/mockData';

export interface ExtendedActivity extends Activity {
  registrationMode?: 'google' | 'built_in';
  registrationFormUrl?: string;
  registrationSheetUrl?: string;
  registrationFormFields?: FormField[];

  feedbackMode?: 'google' | 'built_in';
  feedbackFormUrl?: string;
  feedbackSheetUrl?: string;
  feedbackFormFields?: FormField[];
}

export interface NotificationSettings {
  emails: string[];
  notifyOnRegistration: boolean;
  notifyOnFeedback: boolean;
  webhookUrl?: string;
}

const ACTIVITIES_KEY = 'haoshi_activities_store';
const REVIEWS_KEY = 'haoshi_reviews_store';
const STORIES_KEY = 'haoshi_stories_store';
const RESOURCES_KEY = 'haoshi_resources_store';
const NOTIFICATION_KEY = 'haoshi_notification_settings';
const HOMEPAGE_CONFIG_KEY = 'haoshi_homepage_config_store';
const REGISTRATIONS_KEY = 'haoshi_registrations_store';
const FEEDBACKS_KEY = 'haoshi_feedbacks_store';
const CATEGORIES_KEY = 'haoshi_categories_store';
const TAGS_KEY = 'haoshi_tags_store';
const MEDIA_KEY = 'haoshi_media_store';
const SEO_SETTINGS_KEY = 'haoshi_seo_settings_store';
const USER_ROLE_KEY = 'haoshi_current_user_role';

export const getStoredActivities = (): ExtendedActivity[] => {
  const data = localStorage.getItem(ACTIVITIES_KEY);
  if (!data) {
    // Default initial extended activities
    const extended = initialActivities.map(act => {
      if (act.id === 'airdrop-2026') {
        return {
          ...act,
          registrationFormUrl: 'https://docs.google.com/forms/d/1IETW96EW2nGZPr3ZwrsnHkJRweW1s67pgeu_qLL88HY/edit',
          registrationSheetUrl: 'https://docs.google.com/spreadsheets/d/1O68JJrYpyQht1zwaJRpRd-3kD9OIGHQ8BeroPujKqNA/edit?usp=sharing',
          feedbackFormUrl: '',
          feedbackSheetUrl: ''
        };
      }
      return act;
    });
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(extended));
    return extended;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to parse activities store:', e);
    return initialActivities;
  }
};

export const saveStoredActivities = (activities: ExtendedActivity[]) => {
  localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(activities));
};

export const getStoredReviews = (): Review[] => {
  const data = localStorage.getItem(REVIEWS_KEY);
  if (!data) {
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(initialReviews));
    return initialReviews;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return initialReviews;
  }
};

export const saveStoredReviews = (reviews: Review[]) => {
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
};

export const getStoredStories = (): Story[] => {
  const data = localStorage.getItem(STORIES_KEY);
  if (!data) {
    localStorage.setItem(STORIES_KEY, JSON.stringify(initialStories));
    return initialStories;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return initialStories;
  }
};

export const saveStoredStories = (stories: Story[]) => {
  localStorage.setItem(STORIES_KEY, JSON.stringify(stories));
};

export const getStoredResources = (): Resource[] => {
  const data = localStorage.getItem(RESOURCES_KEY);
  if (!data) {
    localStorage.setItem(RESOURCES_KEY, JSON.stringify(initialResources));
    return initialResources;
  }
  try {
    const list: Resource[] = JSON.parse(data);
    const hasPpt = list.some(r => r.id === 'ppt-guide-101');
    if (!hasPpt) {
      const pptArticle = initialResources.find(r => r.id === 'ppt-guide-101');
      if (pptArticle) {
        list.unshift(pptArticle);
        localStorage.setItem(RESOURCES_KEY, JSON.stringify(list));
      }
    }
    return list;
  } catch (e) {
    return initialResources;
  }
};

export const saveStoredResources = (resources: Resource[]) => {
  localStorage.setItem(RESOURCES_KEY, JSON.stringify(resources));
};

export const getNotificationSettings = (): NotificationSettings => {
  const data = localStorage.getItem(NOTIFICATION_KEY);
  if (!data) {
    const defaultSettings: NotificationSettings = {
      emails: ['ssnfighting0314@gmail.com'],
      notifyOnRegistration: true,
      notifyOnFeedback: true,
      webhookUrl: ''
    };
    localStorage.setItem(NOTIFICATION_KEY, JSON.stringify(defaultSettings));
    return defaultSettings;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return {
      emails: ['ssnfighting0314@gmail.com'],
      notifyOnRegistration: true,
      notifyOnFeedback: true
    };
  }
};

export const saveNotificationSettings = (settings: NotificationSettings) => {
  localStorage.setItem(NOTIFICATION_KEY, JSON.stringify(settings));
};

// HOMEPAGE CONFIG
const defaultHomepageConfig: HomepageConfig = {
  logoImageUrl: '',
  heroBadge: '陪伴高中生探索未來的平台',
  heroTitle: '陪伴高中生',
  heroHighlight: '探索未來亮點',
  heroSubtitle: '透過工作坊、簡報與學習技巧、學長姐實戰經歷分享與跨校交流，陪伴你在高中階段找到更多發聲與探索的方向。',
  primaryBtnText: '查看近期活動',
  primaryBtnUrl: '/activities',
  secondaryBtnText: '閱讀學習資源',
  secondaryBtnUrl: '/resources',
  heroImage: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
  blocks: [
    { id: 'b1', name: 'Hero 主視覺與標語', key: 'hero', enabled: true, order: 1 },
    { id: 'b2', name: '近期活動推薦', key: 'activities', enabled: true, order: 2 },
    { id: 'b3', name: '四大核心方向 (我們提供什麼)', key: 'pillars', enabled: true, order: 3 },
    { id: 'b4', name: '熱門學習資源', key: 'resources', enabled: true, order: 4 },
    { id: 'b5', name: '高中生故事牆', key: 'stories', enabled: true, order: 5 },
    { id: 'b6', name: '最新活動回顧', key: 'reviews', enabled: true, order: 6 },
    { id: 'b7', name: '關於好試發聲', key: 'about', enabled: true, order: 7 }
  ]
};

export const getStoredHomepageConfig = (): HomepageConfig => {
  const data = localStorage.getItem(HOMEPAGE_CONFIG_KEY);
  if (!data) {
    localStorage.setItem(HOMEPAGE_CONFIG_KEY, JSON.stringify(defaultHomepageConfig));
    return defaultHomepageConfig;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return defaultHomepageConfig;
  }
};

export const saveStoredHomepageConfig = (config: HomepageConfig) => {
  localStorage.setItem(HOMEPAGE_CONFIG_KEY, JSON.stringify(config));
};

// REGISTRATIONS STORE
const defaultRegistrations: Registration[] = [
  {
    id: 'reg-001',
    activityId: 'airdrop-2026',
    activityTitle: '好試發聲｜彰化高中生空投工作坊 2026',
    name: '林語涵',
    schoolGrade: '彰化女中 高二',
    email: 'yuhan.lin@example.com',
    phone: '0912-345-678',
    submitDate: '2026-08-01 14:22',
    status: '已錄取',
    notificationSent: true,
    attendance: '已出席',
    note: '希望多了解Canva簡報排版技巧'
  },
  {
    id: 'reg-002',
    activityId: 'airdrop-2026',
    activityTitle: '好試發聲｜彰化高中生空投工作坊 2026',
    name: '張家豪',
    schoolGrade: '彰化高中 高一',
    email: 'chiahao.chang@example.com',
    phone: '0923-456-789',
    submitDate: '2026-08-02 09:15',
    status: '已錄取',
    notificationSent: true,
    attendance: '已出席',
    note: '對18學群升學選擇很有興趣'
  },
  {
    id: 'reg-003',
    activityId: 'interview-salon-2026',
    activityTitle: '學習歷程與模擬面試實戰沙龍',
    name: '陳思涵',
    schoolGrade: '精誠中學 高三',
    email: 'sihan.chen@example.com',
    phone: '0934-567-890',
    submitDate: '2026-08-02 16:40',
    status: '待審核',
    notificationSent: false,
    attendance: '待確認',
    note: '申請醫藥學群，希望能有口試模擬'
  }
];

export const getStoredRegistrations = (): Registration[] => {
  const data = localStorage.getItem(REGISTRATIONS_KEY);
  if (!data) {
    localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(defaultRegistrations));
    return defaultRegistrations;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return defaultRegistrations;
  }
};

export const saveStoredRegistrations = (list: Registration[]) => {
  localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(list));
};

const defaultFeedbacks: FeedbackSubmission[] = [
  {
    id: 'fb-001',
    activityId: 'airdrop-2026',
    activityTitle: '好試發聲｜彰化高中生空投工作坊 2026',
    name: '林語涵',
    email: 'yuhan.lin@example.com',
    submitDate: '2026-08-01 17:30',
    data: {
      'satisfaction': '非常滿意 (5分)',
      'biggestTakeaway': '學到了Canva簡報的對比與留白技巧，自主學習計畫更有頭緒了！',
      'suggestion': '希望下次能有更多學長姐的升學面試經驗分享'
    }
  }
];

export const getStoredFeedbacks = (): FeedbackSubmission[] => {
  const data = localStorage.getItem(FEEDBACKS_KEY);
  if (!data) {
    localStorage.setItem(FEEDBACKS_KEY, JSON.stringify(defaultFeedbacks));
    return defaultFeedbacks;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return defaultFeedbacks;
  }
};

export const saveStoredFeedbacks = (list: FeedbackSubmission[]) => {
  localStorage.setItem(FEEDBACKS_KEY, JSON.stringify(list));
};

// CATEGORIES STORE
const defaultCategories: CategoryItem[] = [
  { id: 'cat-1', name: '升學與科系探索', type: 'resource', description: '包含18學群介紹與校系抉擇指引' },
  { id: 'cat-2', name: '學習歷程', type: 'resource', description: '自主學習計畫與備審檔案排版範例' },
  { id: 'cat-3', name: 'Canva與簡報', type: 'resource', description: '簡報邏輯、字體搭配與視覺排版' },
  { id: 'cat-4', name: 'AI工具', type: 'resource', description: 'ChatGPT / Gemini 學習與輔助閱讀工具' },
  { id: 'cat-5', name: '時間管理', type: 'resource', description: '高中生的段考複習與排表技巧' },
  { id: 'cat-6', name: '學習方法', type: 'resource', description: '記憶法、閱讀筆記與考試對策' },
  { id: 'cat-7', name: '活動教材', type: 'resource', description: '工作坊現場講義與學習單' }
];

export const getStoredCategories = (): CategoryItem[] => {
  const data = localStorage.getItem(CATEGORIES_KEY);
  if (!data) {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(defaultCategories));
    return defaultCategories;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return defaultCategories;
  }
};

export const saveStoredCategories = (cats: CategoryItem[]) => {
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(cats));
};

// TAGS STORE
const defaultTags: TagItem[] = [
  { id: 'tag-1', name: 'Canva', color: '#64EEEF' },
  { id: 'tag-2', name: '簡報設計', color: '#FD7192' },
  { id: 'tag-3', name: '時間管理', color: '#FCCE02' },
  { id: 'tag-4', name: 'AI輔助', color: '#222222' },
  { id: 'tag-5', name: '學習歷程', color: '#64EEEF' },
  { id: 'tag-6', name: '面試技巧', color: '#FD7192' }
];

export const getStoredTags = (): TagItem[] => {
  const data = localStorage.getItem(TAGS_KEY);
  if (!data) {
    localStorage.setItem(TAGS_KEY, JSON.stringify(defaultTags));
    return defaultTags;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return defaultTags;
  }
};

export const saveStoredTags = (tags: TagItem[]) => {
  localStorage.setItem(TAGS_KEY, JSON.stringify(tags));
};

// MEDIA STORE
const defaultMedia: MediaItem[] = [
  {
    id: 'm1',
    title: '空投工作坊主視覺背景',
    url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
    category: 'Homepage',
    uploadDate: '2026-08-01',
    size: '1.2 MB'
  },
  {
    id: 'm2',
    title: '模擬面試活動側拍',
    url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    category: 'Activity',
    uploadDate: '2026-08-01',
    size: '850 KB'
  },
  {
    id: 'm3',
    title: 'Canva簡報技巧文章封面',
    url: 'https://images.unsplash.com/photo-1542744094-3a31b272c490?auto=format&fit=crop&w=1200&q=80',
    category: 'Article',
    uploadDate: '2026-08-02',
    size: '920 KB'
  }
];

export const getStoredMedia = (): MediaItem[] => {
  const data = localStorage.getItem(MEDIA_KEY);
  if (!data) {
    localStorage.setItem(MEDIA_KEY, JSON.stringify(defaultMedia));
    return defaultMedia;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return defaultMedia;
  }
};

export const saveStoredMedia = (media: MediaItem[]) => {
  localStorage.setItem(MEDIA_KEY, JSON.stringify(media));
};

// SEO SETTINGS STORE
const defaultSEOSettings: SEOSetting[] = [
  {
    pageKey: 'home',
    pageName: '網站首頁',
    path: '/',
    metaTitle: '好試發聲｜陪伴高中生探索未來的交流平台',
    metaDescription: '好試發聲提供高中生全額免費工作坊、Canva簡報技巧、學習歷程檔案整理與跨校交流夥伴陪伴。',
    ogImage: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
    slug: '',
    index: true,
    canonicalUrl: 'https://haoshi-youth.org/'
  },
  {
    pageKey: 'activities',
    pageName: '近期活動',
    path: '/activities',
    metaTitle: '近期活動資訊｜好試發聲',
    metaDescription: '查看好試發聲專為高中生打造的高效工作坊與交流沙龍，全額免費公開報名。',
    ogImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    slug: 'activities',
    index: true,
    canonicalUrl: 'https://haoshi-youth.org/activities'
  },
  {
    pageKey: 'resources',
    pageName: '學習資源',
    path: '/resources',
    metaTitle: '學習資源專區｜好試發聲陪伴高中生自學指南',
    metaDescription: '收錄Canva簡報範本、18學群科系解密、AI工具筆記與高中生自學手冊。',
    ogImage: 'https://images.unsplash.com/photo-1542744094-3a31b272c490?auto=format&fit=crop&w=1200&q=80',
    slug: 'resources',
    index: true,
    canonicalUrl: 'https://haoshi-youth.org/resources'
  }
];

export const getStoredSEOSettings = (): SEOSetting[] => {
  const data = localStorage.getItem(SEO_SETTINGS_KEY);
  if (!data) {
    localStorage.setItem(SEO_SETTINGS_KEY, JSON.stringify(defaultSEOSettings));
    return defaultSEOSettings;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return defaultSEOSettings;
  }
};

export const saveStoredSEOSettings = (settings: SEOSetting[]) => {
  localStorage.setItem(SEO_SETTINGS_KEY, JSON.stringify(settings));
};

// USER ROLE STORE
export const getStoredUserRole = (): UserRole => {
  const data = localStorage.getItem(USER_ROLE_KEY);
  if (!data) return 'Super Admin';
  return (data as UserRole) || 'Super Admin';
};

export const saveStoredUserRole = (role: UserRole) => {
  localStorage.setItem(USER_ROLE_KEY, role);
};

