import React, { useState } from 'react';
import { ExternalLink, Plus, Search, Bell, Sparkles, ShieldCheck, Home } from 'lucide-react';
import { AdminTab } from './AdminSidebar';
import { UserRole } from '../../types';

interface AdminHeaderProps {
  activeTab: AdminTab;
  onQuickAdd: (type: 'activity' | 'article' | 'story' | 'review') => void;
  userRole: UserRole;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const tabTitleMap: Record<AdminTab, { title: string; subtitle: string }> = {
  dashboard: { title: '主控台首頁', subtitle: '查看今日營運概況、待處理事項與即時統計' },
  homepage: { title: '首頁與版塊管理', subtitle: '自由開關、排序首頁區塊與編輯 Hero 主視覺' },
  activities: { title: '活動管理', subtitle: '發布工作坊、設定 4 大連結、管理流程與複製活動' },
  articles: { title: '文章與學習資源', subtitle: '編寫 Notion 風格筆記、設定分類、Tag 與首頁推薦' },
  stories: { title: '高中生故事牆', subtitle: '記錄與展示高中生的真心迴響、名言與經驗故事' },
  reviews: { title: '活動回顧管理', subtitle: '整合活動現場照片、影音、問卷心得與成果' },
  registrations: { title: '報名管理與名單', subtitle: '審核高中生報名資料、掌握出席狀況與匯出名單' },
  media: { title: '照片與媒體庫', subtitle: '集中集中管理全站影像資產、支援分類與快速複製' },
  categories: { title: '分類與 Tag 管理', subtitle: '統一維護資源分類與常用關鍵字標籤' },
  featured: { title: '首頁推薦內容', subtitle: '一鍵勾選設定顯示於首頁的重點活動、文章與故事' },
  seo: { title: 'SEO 搜尋引擎設定', subtitle: '各頁面 Meta 標籤設定與 Google 搜尋實時預覽' },
  settings: { title: '系統設定與權限', subtitle: '切換權限角色、設定 Email 通知與未來擴充藍圖' }
};

export default function AdminHeader({
  activeTab,
  onQuickAdd,
  userRole,
  onLogout,
  searchQuery,
  setSearchQuery
}: AdminHeaderProps) {
  const [showQuickAddMenu, setShowQuickAddMenu] = useState(false);
  const currentInfo = tabTitleMap[activeTab] || { title: 'Platform CMS', subtitle: '平台管理中心' };

  return (
    <header className="bg-white border-b border-[#E7E7E7] px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 z-30">
      <div>
        <h1 className="text-xl font-black text-[#222222] tracking-tight">{currentInfo.title}</h1>
        <p className="text-xs font-medium text-gray-500 mt-0.5">{currentInfo.subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search Input */}
        <div className="relative w-48 sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="全站搜尋內容與報名..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FD7192]"
          />
        </div>

        {/* Quick Add Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowQuickAddMenu(!showQuickAddMenu)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold text-white bg-[#FD7192] hover:bg-[#e05677] rounded-xl border border-[#222222] shadow-xs transition-all"
          >
            <Plus size={15} />
            <span>快速新增</span>
          </button>

          {showQuickAddMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-[#222222] shadow-[4px_4px_0_#222222] rounded-xl py-1 z-50">
              <button
                onClick={() => { onQuickAdd('activity'); setShowQuickAddMenu(false); }}
                className="w-full text-left px-4 py-2 text-xs font-bold text-[#222222] hover:bg-[#64EEEF]/20 flex items-center gap-2"
              >
                <span>📅</span> 新增活動
              </button>
              <button
                onClick={() => { onQuickAdd('article'); setShowQuickAddMenu(false); }}
                className="w-full text-left px-4 py-2 text-xs font-bold text-[#222222] hover:bg-[#64EEEF]/20 flex items-center gap-2"
              >
                <span>📚</span> 新增文章 / 資源
              </button>
              <button
                onClick={() => { onQuickAdd('story'); setShowQuickAddMenu(false); }}
                className="w-full text-left px-4 py-2 text-xs font-bold text-[#222222] hover:bg-[#64EEEF]/20 flex items-center gap-2"
              >
                <span>🌟</span> 新增高中生故事
              </button>
              <button
                onClick={() => { onQuickAdd('review'); setShowQuickAddMenu(false); }}
                className="w-full text-left px-4 py-2 text-xs font-bold text-[#222222] hover:bg-[#64EEEF]/20 flex items-center gap-2"
              >
                <span>📸</span> 新增活動回顧
              </button>
            </div>
          )}
        </div>

        {/* Open Front-end Home */}
        <a
          href="/"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#222222] bg-[#64EEEF] hover:bg-[#4edde0] border border-[#222222] rounded-xl shadow-xs transition-colors"
        >
          <Home size={14} />
          <span>返回首頁</span>
        </a>
      </div>
    </header>
  );
}
