import React from 'react';
import { 
  LayoutDashboard, LayoutTemplate, Calendar, BookOpen, UserCheck, 
  MessageSquare, Image, FolderTree, Tag, Sparkles, SearchCheck, Settings, LogOut, ChevronRight, Shield
} from 'lucide-react';
import { LogoIcon } from '../Logo';
import { UserRole } from '../../types';

export type AdminTab = 
  | 'dashboard'
  | 'homepage'
  | 'activities'
  | 'articles'
  | 'stories'
  | 'reviews'
  | 'registrations'
  | 'media'
  | 'categories'
  | 'featured'
  | 'seo'
  | 'settings';

interface AdminSidebarProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  userRole: UserRole;
  onLogout: () => void;
}

export default function AdminSidebar({ activeTab, setActiveTab, userRole, onLogout }: AdminSidebarProps) {
  const menuGroups = [
    {
      group: '平台總覽',
      items: [
        { id: 'dashboard' as AdminTab, label: '主控台首頁', icon: <LayoutDashboard size={18} /> },
        { id: 'homepage' as AdminTab, label: '首頁與版塊管理', icon: <LayoutTemplate size={18} /> },
      ]
    },
    {
      group: '內容與活動發布',
      items: [
        { id: 'activities' as AdminTab, label: '活動管理', icon: <Calendar size={18} /> },
        { id: 'articles' as AdminTab, label: '文章與學習資源', icon: <BookOpen size={18} /> },
        { id: 'stories' as AdminTab, label: '高中生故事', icon: <UserCheck size={18} /> },
        { id: 'reviews' as AdminTab, label: '活動回顧管理', icon: <MessageSquare size={18} /> },
      ]
    },
    {
      group: '營運與資產庫',
      items: [
        { id: 'registrations' as AdminTab, label: '報名管理與名單', icon: <UserCheck size={18} /> },
        { id: 'media' as AdminTab, label: '照片與媒體庫', icon: <Image size={18} /> },
        { id: 'categories' as AdminTab, label: '分類與 Tag 管理', icon: <FolderTree size={18} /> },
        { id: 'featured' as AdminTab, label: '首頁推薦內容', icon: <Sparkles size={18} /> },
      ]
    },
    {
      group: 'SEO 與系統設定',
      items: [
        { id: 'seo' as AdminTab, label: 'SEO 搜尋引擎設定', icon: <SearchCheck size={18} /> },
        { id: 'settings' as AdminTab, label: '系統設定與權限', icon: <Settings size={18} /> },
      ]
    }
  ];

  return (
    <aside className="w-64 bg-white border-r border-[#E7E7E7] flex flex-col justify-between shrink-0 min-h-screen">
      <div>
        {/* Brand Header */}
        <div className="p-5 border-b border-[#E7E7E7] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#64EEEF] border border-[#222222] flex items-center justify-center p-1.5 shadow-xs">
              <LogoIcon className="w-full h-full text-[#222222]" />
            </div>
            <div>
              <div className="font-black text-sm text-[#222222] leading-tight">好試發聲</div>
              <div className="text-[11px] font-extrabold text-[#FD7192] uppercase tracking-wider">Platform CMS</div>
            </div>
          </div>
          <span className="px-2 py-0.5 bg-[#FCCE02]/20 text-[#222222] border border-[#FCCE02] rounded-md text-[10px] font-extrabold">
            v1.0
          </span>
        </div>

        {/* User Role Card */}
        <div className="mx-4 mt-4 p-3 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-[#FD7192]" />
            <div>
              <div className="text-[11px] font-bold text-gray-400 uppercase">當前權限角色</div>
              <div className="text-xs font-black text-[#222222]">{userRole}</div>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        </div>

        {/* Navigation Links */}
        <nav className="p-3 space-y-6">
          {menuGroups.map((group, idx) => (
            <div key={idx} className="space-y-1">
              <div className="px-3 text-[11px] font-black text-gray-400 uppercase tracking-wider mb-2">
                {group.group}
              </div>
              {group.items.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                      isActive
                        ? 'bg-[#FD7192] text-white border border-[#222222] shadow-xs'
                        : 'text-gray-700 hover:bg-[#FAFDFD] hover:text-[#222222]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {item.icon}
                      <span>{item.label}</span>
                    </div>
                    {isActive && <ChevronRight size={14} className="text-white" />}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-[#E7E7E7] bg-white">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-100 hover:bg-rose-50 text-gray-700 hover:text-rose-600 border border-[#E7E7E7] hover:border-rose-200 rounded-xl text-xs font-extrabold transition-colors"
        >
          <LogOut size={16} /> 退出後台管理
        </button>
      </div>
    </aside>
  );
}
