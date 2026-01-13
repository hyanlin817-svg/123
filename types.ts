
export interface Work {
  id: string;
  name: string;
  technique: string;
  cycle: string;
  dimensions: string;
  images: string[];
  videoUrl?: string; // 新增作品视频
  price: string;
  concept: string;
  socialSignificance: string;
}

export interface MediaIP {
  platform: string;
  handle: string;
  followers: string;
  description: string;
  highlights: string[];
  profileUrl?: string; // 新增个人主页链接
}

export interface Inheritor {
  id: string;
  name: string;
  avatar?: string; // 传承人头像
  contact: string;
  skillAndLevel: string;
  bio: {
    birthDate?: string;
    birthPlace?: string;
    experience: string[];
    awards: string[];
  };
  mediaIP?: MediaIP; // 个人新媒体IP与创作展示
  works: Work[];
}

export interface SiteConfig {
  headerTitle: string;
  headerSubtitle: string;
  footerTitle: string;
  footerDescription: string;
  footerTags: string[];
}

export type ViewType = 'list' | 'detail' | 'upload' | 'settings';
