import React from 'react';
import { 
  Calendar, BookOpen, Users, MessageSquare, Plus, ArrowRight, 
  Clock, AlertCircle, CheckCircle2, TrendingUp, Sparkles, Layers 
} from 'lucide-react';
import { ExtendedActivity } from '../../lib/dataStore';
import { Resource, Story, Review, Registration } from '../../types';
import { AdminTab } from './AdminSidebar';

interface DashboardOverviewProps {
  activities: ExtendedActivity[];
  resources: Resource[];
  stories: Story[];
  reviews: Review[];
  registrations: Registration[];
  setActiveTab: (tab: AdminTab) => void;
  onQuickAdd: (type: 'activity' | 'article' | 'story' | 'review') => void;
}

export default function DashboardOverview({
  activities,
  resources,
  stories,
  reviews,
  registrations,
  setActiveTab,
  onQuickAdd
}: DashboardOverviewProps) {
  const openActivities = activities.filter(a => a.status === '開放報名' || a.status === '即將額滿');
  const pendingRegistrations = registrations.filter(r => r.status === '待審核');

  return (
    <div className="space-y-8">
      {/* 1. TOP SNAPSHOT STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase">進行中活動</span>
            <div className="w-9 h-9 rounded-xl bg-[#64EEEF]/30 text-[#222222] border border-[#64EEEF] flex items-center justify-center">
              <Calendar size={18} />
            </div>
          </div>
          <div className="text-3xl font-black text-[#222222]">{openActivities.length} <span className="text-xs font-medium text-gray-400">場開放報名</span></div>
          <div className="mt-3 text-[11px] text-gray-500 font-bold flex items-center gap-1">
            <TrendingUp size={12} className="text-[#FD7192]" /> 總計發布 {activities.length} 場活動
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase">待審核報名</span>
            <div className="w-9 h-9 rounded-xl bg-[#FD7192]/20 text-[#FD7192] border border-[#FD7192] flex items-center justify-center">
              <Users size={18} />
            </div>
          </div>
          <div className="text-3xl font-black text-[#222222]">{pendingRegistrations.length} <span className="text-xs font-medium text-gray-400">位高中生待審</span></div>
          <div className="mt-3 text-[11px] text-gray-500 font-bold flex items-center gap-1">
            <CheckCircle2 size={12} className="text-emerald-500" /> 已錄取 {registrations.filter(r => r.status === '已錄取').length} 人
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase">學習資源文章</span>
            <div className="w-9 h-9 rounded-xl bg-[#FCCE02]/30 text-[#222222] border border-[#FCCE02] flex items-center justify-center">
              <BookOpen size={18} />
            </div>
          </div>
          <div className="text-3xl font-black text-[#222222]">{resources.length} <span className="text-xs font-medium text-gray-400">篇在線內容</span></div>
          <div className="mt-3 text-[11px] text-gray-500 font-bold">
            包含 Canva 簡報、AI 工具與備審技巧
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase">高中生故事與回顧</span>
            <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 border border-purple-300 flex items-center justify-center">
              <Sparkles size={18} />
            </div>
          </div>
          <div className="text-3xl font-black text-[#222222]">{stories.length + reviews.length} <span className="text-xs font-medium text-gray-400">筆真誠紀錄</span></div>
          <div className="mt-3 text-[11px] text-gray-500 font-bold">
            {stories.length} 篇故事 + {reviews.length} 篇活動回顧
          </div>
        </div>
      </div>

      {/* 2. QUICK ACTIONS BAR */}
      <div className="bg-white p-6 rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222]">
        <h2 className="text-sm font-black text-[#222222] uppercase tracking-wider mb-4 flex items-center gap-2">
          <span>⚡</span> 平台快捷操作 (Platform Quick Actions)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <button
            onClick={() => onQuickAdd('activity')}
            className="p-4 bg-[#64EEEF]/20 hover:bg-[#64EEEF]/40 border border-[#222222] rounded-xl flex items-center gap-3 transition-colors text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-white border border-[#222222] flex items-center justify-center shrink-0">
              <Plus size={16} className="text-[#222222]" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#222222]">＋ 新增活動</div>
              <div className="text-[11px] text-gray-500">發布工作坊/沙龍</div>
            </div>
          </button>

          <button
            onClick={() => onQuickAdd('article')}
            className="p-4 bg-[#FD7192]/20 hover:bg-[#FD7192]/30 border border-[#222222] rounded-xl flex items-center gap-3 transition-colors text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-white border border-[#222222] flex items-center justify-center shrink-0">
              <Plus size={16} className="text-[#FD7192]" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#222222]">＋ 新增文章</div>
              <div className="text-[11px] text-gray-500">Notion 格式發布</div>
            </div>
          </button>

          <button
            onClick={() => onQuickAdd('story')}
            className="p-4 bg-[#FCCE02]/20 hover:bg-[#FCCE02]/40 border border-[#222222] rounded-xl flex items-center gap-3 transition-colors text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-white border border-[#222222] flex items-center justify-center shrink-0">
              <Plus size={16} className="text-[#222222]" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#222222]">＋ 新增故事</div>
              <div className="text-[11px] text-gray-500">記錄學生名言</div>
            </div>
          </button>

          <button
            onClick={() => onQuickAdd('review')}
            className="p-4 bg-purple-100 hover:bg-purple-200 border border-[#222222] rounded-xl flex items-center gap-3 transition-colors text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-white border border-[#222222] flex items-center justify-center shrink-0">
              <Plus size={16} className="text-purple-600" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#222222]">＋ 新增回顧</div>
              <div className="text-[11px] text-gray-500">整理照片與問卷</div>
            </div>
          </button>
        </div>
      </div>

      {/* 3. MAIN DASHBOARD CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: PENDING ITEMS & RECENT REGISTRATIONS */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-[#E7E7E7] p-6">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E7E7E7]">
              <div className="flex items-center gap-2">
                <AlertCircle size={18} className="text-[#FD7192]" />
                <h3 className="text-base font-black text-[#222222]">待處理事項 & 最新報名</h3>
              </div>
              <button 
                onClick={() => setActiveTab('registrations')} 
                className="text-xs font-extrabold text-[#FD7192] hover:underline flex items-center gap-1"
              >
                前往報名管理 <ArrowRight size={12} />
              </button>
            </div>

            {pendingRegistrations.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-xs font-bold">
                🎉 太棒了！目前沒有待審核的報名名單。
              </div>
            ) : (
              <div className="space-y-3">
                {pendingRegistrations.map(reg => (
                  <div key={reg.id} className="p-4 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-[#222222]">{reg.name}</span>
                        <span className="text-xs font-medium text-gray-500">({reg.schoolGrade})</span>
                      </div>
                      <div className="text-xs text-gray-500 font-medium mt-1">
                        報名活動：<span className="text-[#222222] font-bold">{reg.activityTitle}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveTab('registrations')}
                      className="px-3 py-1.5 bg-[#FD7192] text-white text-xs font-extrabold rounded-lg border border-[#222222]"
                    >
                      審核資料
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RECENTLY EDITED ARTICLES */}
          <div className="bg-white rounded-2xl border border-[#E7E7E7] p-6">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E7E7E7]">
              <h3 className="text-base font-black text-[#222222] flex items-center gap-2">
                <Clock size={18} className="text-[#64EEEF]" /> 最近發布的學習資源
              </h3>
              <button 
                onClick={() => setActiveTab('articles')} 
                className="text-xs font-extrabold text-[#FD7192] hover:underline flex items-center gap-1"
              >
                查看全部文章 <ArrowRight size={12} />
              </button>
            </div>

            <div className="space-y-3">
              {resources.slice(0, 4).map(res => (
                <div key={res.id} className="p-4 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] flex items-center justify-between hover:border-[#222222] transition-all">
                  <div>
                    <span className="px-2 py-0.5 bg-[#64EEEF]/30 text-[#222222] text-[10px] font-extrabold rounded border border-[#64EEEF] mr-2">
                      {res.category}
                    </span>
                    <span className="font-extrabold text-xs text-[#222222]">{res.title}</span>
                  </div>
                  <span className="text-[11px] font-bold text-gray-400">{res.publishDate}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: RECENT ACTIVITIES & SYSTEM STATUS */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-[#E7E7E7] p-6">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E7E7E7]">
              <h3 className="text-base font-black text-[#222222]">近期活動列表</h3>
              <button 
                onClick={() => setActiveTab('activities')} 
                className="text-xs font-extrabold text-[#FD7192] hover:underline flex items-center gap-1"
              >
                活動列表 <ArrowRight size={12} />
              </button>
            </div>

            <div className="space-y-3">
              {activities.slice(0, 3).map(act => (
                <div key={act.id} className="p-4 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-[#FD7192] text-white text-[10px] font-extrabold rounded-md">
                      {act.status}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">{act.date}</span>
                  </div>
                  <div className="text-xs font-black text-[#222222]">{act.title}</div>
                  <div className="text-[11px] text-gray-500">地點：{act.location} ({act.format})</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#64EEEF]/15 rounded-2xl border-2 border-[#222222] p-6 shadow-xs">
            <h4 className="text-xs font-black text-[#222222] uppercase tracking-wider mb-2">💡 Platform Operating Tip</h4>
            <p className="text-xs text-gray-700 font-medium leading-relaxed">
              管理員不需要懂程式碼！您在 Platform CMS 新增的任何活動、文章、高中生故事或回顧，皆會透過本地與數據庫同步於前台展現。
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
