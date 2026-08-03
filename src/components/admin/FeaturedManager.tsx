import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Save, Calendar, BookOpen, UserCheck, MessageSquare } from 'lucide-react';
import { ExtendedActivity, saveStoredActivities } from '../../lib/dataStore';
import { Resource, Story, Review } from '../../types';
import { saveStoredResources, saveStoredStories, saveStoredReviews } from '../../lib/dataStore';

interface FeaturedManagerProps {
  activities: ExtendedActivity[];
  setActivities: React.Dispatch<React.SetStateAction<ExtendedActivity[]>>;
  resources: Resource[];
  setResources: React.Dispatch<React.SetStateAction<Resource[]>>;
  stories: Story[];
  setStories: React.Dispatch<React.SetStateAction<Story[]>>;
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
}

export default function FeaturedManager({
  activities, setActivities,
  resources, setResources,
  stories, setStories,
  reviews, setReviews
}: FeaturedManagerProps) {
  const [toast, setToast] = useState(false);

  const toggleActivityRec = (id: string) => {
    const updated = activities.map(a => a.id === id ? { ...a, isHomepageRecommended: a.isHomepageRecommended === false ? true : false } : a);
    setActivities(updated);
    saveStoredActivities(updated);
    triggerToast();
  };

  const toggleResourceRec = (id: string) => {
    const updated = resources.map(r => r.id === id ? { ...r, isHomepageRecommended: r.isHomepageRecommended === false ? true : false } : r);
    setResources(updated);
    saveStoredResources(updated);
    triggerToast();
  };

  const toggleStoryRec = (id: string) => {
    const updated = stories.map(s => s.id === id ? { ...s, isHomepageRecommended: s.isHomepageRecommended === false ? true : false } : s);
    setStories(updated);
    saveStoredStories(updated);
    triggerToast();
  };

  const toggleReviewRec = (id: string) => {
    const updated = reviews.map(r => r.id === id ? { ...r, isHomepageRecommended: r.isHomepageRecommended === false ? true : false } : r);
    setReviews(updated);
    saveStoredReviews(updated);
    triggerToast();
  };

  const triggerToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="flex items-center justify-between p-5 bg-white rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222]">
        <div>
          <h2 className="text-base font-black text-[#222222]">首頁精選推薦內容管理 (Homepage Featured Selector)</h2>
          <p className="text-xs text-gray-500 font-medium">快速勾選在首頁顯示的活動、熱門文章、高中生故事與活動回顧</p>
        </div>
        {toast && (
          <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 animate-pulse">
            <CheckCircle2 size={16} /> 已更新首頁推薦狀態！
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* 1. ACTIVITIES */}
        <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] space-y-4">
          <h3 className="text-sm font-black text-[#222222] flex items-center gap-2 pb-3 border-b border-[#E7E7E7]">
            <Calendar size={16} className="text-[#FD7192]" /> 首頁近期活動區塊 ({activities.filter(a => a.isHomepageRecommended !== false).length} 場)
          </h3>
          <div className="space-y-2">
            {activities.map(a => {
              const isRec = a.isHomepageRecommended !== false;
              return (
                <div key={a.id} className="p-3 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] flex items-center justify-between">
                  <span className="font-extrabold text-xs text-[#222222] line-clamp-1">{a.title}</span>
                  <button
                    onClick={() => toggleActivityRec(a.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-extrabold border ${
                      isRec 
                        ? 'bg-[#FD7192] text-white border-[#222222]' 
                        : 'bg-white text-gray-400 border-gray-300'
                    }`}
                  >
                    {isRec ? '✓ 首頁展示中' : '＋ 設為推薦'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. RESOURCES */}
        <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] space-y-4">
          <h3 className="text-sm font-black text-[#222222] flex items-center gap-2 pb-3 border-b border-[#E7E7E7]">
            <BookOpen size={16} className="text-[#64EEEF]" /> 首頁熱門學習資源 ({resources.filter(r => r.isHomepageRecommended !== false).length} 篇)
          </h3>
          <div className="space-y-2">
            {resources.map(r => {
              const isRec = r.isHomepageRecommended !== false;
              return (
                <div key={r.id} className="p-3 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] flex items-center justify-between">
                  <span className="font-extrabold text-xs text-[#222222] line-clamp-1">{r.title}</span>
                  <button
                    onClick={() => toggleResourceRec(r.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-extrabold border ${
                      isRec 
                        ? 'bg-[#64EEEF] text-[#222222] border-[#222222]' 
                        : 'bg-white text-gray-400 border-gray-300'
                    }`}
                  >
                    {isRec ? '✓ 首頁展示中' : '＋ 設為推薦'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. STORIES */}
        <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] space-y-4">
          <h3 className="text-sm font-black text-[#222222] flex items-center gap-2 pb-3 border-b border-[#E7E7E7]">
            <UserCheck size={16} className="text-[#FCCE02]" /> 首頁高中生故事 ({stories.filter(s => s.isHomepageRecommended !== false).length} 篇)
          </h3>
          <div className="space-y-2">
            {stories.map(s => {
              const isRec = s.isHomepageRecommended !== false;
              return (
                <div key={s.id} className="p-3 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] flex items-center justify-between">
                  <span className="font-extrabold text-xs text-[#222222] line-clamp-1">{s.title} ({s.author})</span>
                  <button
                    onClick={() => toggleStoryRec(s.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-extrabold border ${
                      isRec 
                        ? 'bg-[#FCCE02] text-[#222222] border-[#222222]' 
                        : 'bg-white text-gray-400 border-gray-300'
                    }`}
                  >
                    {isRec ? '✓ 首頁展示中' : '＋ 設為推薦'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. REVIEWS */}
        <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] space-y-4">
          <h3 className="text-sm font-black text-[#222222] flex items-center gap-2 pb-3 border-b border-[#E7E7E7]">
            <MessageSquare size={16} className="text-purple-600" /> 首頁最新活動回顧 ({reviews.filter(rev => rev.isHomepageRecommended !== false).length} 篇)
          </h3>
          <div className="space-y-2">
            {reviews.map(rev => {
              const isRec = rev.isHomepageRecommended !== false;
              return (
                <div key={rev.id} className="p-3 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] flex items-center justify-between">
                  <span className="font-extrabold text-xs text-[#222222] line-clamp-1">{rev.activityTitle}</span>
                  <button
                    onClick={() => toggleReviewRec(rev.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-extrabold border ${
                      isRec 
                        ? 'bg-purple-200 text-purple-900 border-[#222222]' 
                        : 'bg-white text-gray-400 border-gray-300'
                    }`}
                  >
                    {isRec ? '✓ 首頁展示中' : '＋ 設為推薦'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
