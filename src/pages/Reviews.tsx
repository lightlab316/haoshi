import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Award, Image as ImageIcon, Sparkles, ArrowRight } from 'lucide-react';
import { getStoredReviews, getStoredActivities, ExtendedActivity } from '../lib/dataStore';
import { Review } from '../types';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [activities, setActivities] = useState<ExtendedActivity[]>([]);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  useEffect(() => {
    setReviews(getStoredReviews());
    setActivities(getStoredActivities());
  }, []);

  return (
    <div className="bg-bg-primary min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="bg-white border border-gray-200 rounded-3xl p-8 md:p-12 mb-12 shadow-sm text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-100 text-amber-800 text-xs font-bold rounded-full mb-4">
            <Sparkles size={14} /> 現場實錄與學習紀錄
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            活動回顧
          </h1>
          <p className="text-base md:text-lg text-text-muted font-medium leading-relaxed">
            紀錄每一場工作坊與沙龍中的感動、實作成果與學員回饋。<br className="hidden sm:block"/>
            照片與真實故事，帶你重溫好試發聲的熱血時刻。
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div 
              key={rev.id}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col hover:shadow-lg transition-all"
            >
              <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
                <img 
                  src={rev.images[0] || 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80'} 
                  alt={rev.activityTitle}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 px-3 py-1 bg-black/60 backdrop-blur-sm text-white text-xs font-bold rounded-lg flex items-center gap-1">
                  <ImageIcon size={12} /> {rev.images.length} 張照片
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-xs font-bold text-amber-600 mb-2">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {rev.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><MapPin size={12} /> {rev.location}</span>
                </div>

                <h2 className="text-xl font-black text-gray-900 mb-3 leading-snug">
                  {rev.activityTitle}
                </h2>

                <p className="text-xs sm:text-sm text-text-muted font-medium line-clamp-2 leading-relaxed mb-6">
                  {rev.storyContent || rev.content}
                </p>

                {rev.results && rev.results.length > 0 && (
                  <div className="bg-gray-50 p-3.5 rounded-xl mb-6 space-y-1">
                    <div className="text-[11px] font-bold text-amber-700 uppercase tracking-wider mb-1">🎯 活動亮點成果</div>
                    {rev.results.slice(0, 2).map((res, i) => (
                      <div key={i} className="text-xs text-gray-700 font-medium flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></span>
                        <span className="line-clamp-1">{res}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                    <Users size={12} /> {rev.participantsCount} 人參與
                  </span>
                  <button
                    onClick={() => setSelectedReview(rev)}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1"
                  >
                    查看完整故事 <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* REVIEW DETAIL MODAL */}
      {selectedReview && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-10 relative shadow-2xl">
            <button 
              onClick={() => setSelectedReview(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 font-bold text-xl w-8 h-8 flex items-center justify-center rounded-full bg-gray-100"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 text-xs font-bold text-amber-600 mb-2">
              <span>{selectedReview.date}</span>
              <span>•</span>
              <span>{selectedReview.location}</span>
              <span>•</span>
              <span>{selectedReview.participantsCount} 位學員參與</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-6">
              {selectedReview.activityTitle}
            </h1>

            {/* Photo Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {selectedReview.images.map((imgUrl, i) => (
                <img 
                  key={i} 
                  src={imgUrl} 
                  alt={`${selectedReview.activityTitle} 現場照片 ${i+1}`}
                  className="w-full h-48 md:h-56 object-cover rounded-2xl shadow-sm border border-gray-100"
                />
              ))}
            </div>

            {/* Story Content */}
            <div className="text-sm md:text-base text-gray-700 leading-relaxed font-medium space-y-4 whitespace-pre-wrap mb-8 pb-6 border-b border-gray-100">
              {selectedReview.storyContent || selectedReview.content}
            </div>

            {/* Outcomes & Feedback Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {selectedReview.results && selectedReview.results.length > 0 && (
                <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl">
                  <h3 className="text-sm font-bold text-amber-900 mb-3 flex items-center gap-2">
                    <Award size={16} className="text-amber-600" /> 活動具體收穫與產出
                  </h3>
                  <ul className="space-y-2">
                    {selectedReview.results.map((r, i) => (
                      <li key={i} className="text-xs sm:text-sm text-amber-800 font-medium flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2"></span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedReview.highlights && selectedReview.highlights.length > 0 && (
                <div className="bg-gray-50 border border-gray-200 p-5 rounded-2xl">
                  <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Sparkles size={16} className="text-amber-500" /> 高中生學員回饋話語
                  </h3>
                  <ul className="space-y-2">
                    {selectedReview.highlights.map((h, i) => (
                      <li key={i} className="text-xs sm:text-sm text-gray-700 font-serif italic">
                        「{h}」
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
