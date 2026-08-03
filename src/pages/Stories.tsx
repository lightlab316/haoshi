import React, { useState, useEffect } from 'react';
import { Quote, Sparkles, Heart, ArrowRight, UserCheck } from 'lucide-react';
import { getStoredStories } from '../lib/dataStore';
import { Story } from '../types';

export default function Stories() {
  const [stories, setStories] = useState<Story[]>([]);
  const [activeStory, setActiveStory] = useState<Story | null>(null);

  useEffect(() => {
    setStories(getStoredStories());
  }, []);

  return (
    <div className="bg-bg-primary min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="bg-white border border-gray-200 rounded-3xl p-8 md:p-12 mb-12 shadow-sm text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-100 text-amber-800 text-xs font-bold rounded-full mb-4">
            <Heart size={14} /> 高中生真實轉變故事
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            高中生故事
          </h1>
          <p className="text-base md:text-lg text-text-muted font-medium leading-relaxed">
            每個加入好試發聲的高中生，都有自己的迷惘與嘗試。<br className="hidden sm:block"/>
            看他們如何在這裡跨出第一步、找到志同道合的夥伴，並學會自信發聲。
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story) => (
            <div 
              key={story.id}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                  <img src={story.coverImage} alt={story.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-white/95 backdrop-blur-sm rounded-lg text-xs font-bold text-gray-900 shadow-sm">
                    {story.schoolGrade || story.role}
                  </div>
                </div>

                <div className="p-6">
                  {/* One Line Quote */}
                  <div className="text-amber-600 font-serif italic text-base font-bold mb-3 leading-snug">
                    「{story.quote}」
                  </div>

                  <h2 className="text-xl font-black text-gray-900 mb-3 leading-snug">
                    {story.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-text-muted font-medium line-clamp-3 leading-relaxed mb-6">
                    {story.summary}
                  </p>

                  {/* Highlights Pill */}
                  {story.biggestGain && (
                    <div className="bg-amber-50 p-3 rounded-xl text-xs font-medium text-amber-900 mb-4">
                      ✨ <strong>核心收穫：</strong> {story.biggestGain}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-gray-100 flex items-center justify-between mt-auto">
                <span className="text-xs font-bold text-gray-700">{story.author}</span>
                <button
                  onClick={() => setActiveStory(story)}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1"
                >
                  閱讀全文 <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* STORY DETAIL MODAL */}
      {activeStory && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-10 relative shadow-2xl">
            <button 
              onClick={() => setActiveStory(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 font-bold text-xl w-8 h-8 flex items-center justify-center rounded-full bg-gray-100"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 text-xs font-bold text-amber-600 mb-2">
              <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-lg">{activeStory.schoolGrade || activeStory.role}</span>
              <span>•</span>
              <span>{activeStory.author}</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-4">
              {activeStory.title}
            </h1>

            {/* Core Quote Callout */}
            <div className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-2xl text-amber-900 text-sm md:text-base font-bold italic mb-6">
              「{activeStory.quote}」
            </div>

            {/* Structured Facts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-2xl text-xs sm:text-sm mb-6">
              {activeStory.background && (
                <div>
                  <span className="font-bold text-gray-500 block">最初的迷惘與背景：</span>
                  <span className="text-gray-800 font-medium">{activeStory.background}</span>
                </div>
              )}
              {activeStory.participatedActivity && (
                <div>
                  <span className="font-bold text-gray-500 block">曾參加的活動：</span>
                  <span className="text-gray-800 font-medium">{activeStory.participatedActivity}</span>
                </div>
              )}
              {activeStory.biggestGain && (
                <div>
                  <span className="font-bold text-gray-500 block">最大的收穫與突破：</span>
                  <span className="text-gray-800 font-medium">{activeStory.biggestGain}</span>
                </div>
              )}
              {activeStory.currentChange && (
                <div>
                  <span className="font-bold text-gray-500 block">現在的轉變：</span>
                  <span className="text-gray-800 font-medium">{activeStory.currentChange}</span>
                </div>
              )}
            </div>

            {/* Cover image */}
            {activeStory.coverImage && (
              <img src={activeStory.coverImage} alt={activeStory.title} className="w-full h-64 object-cover rounded-2xl mb-6" />
            )}

            {/* Story Full Content */}
            <div className="text-sm md:text-base text-gray-700 leading-relaxed font-medium space-y-4 whitespace-pre-wrap mb-8 pb-6 border-b border-gray-100">
              {activeStory.content}
            </div>

            {/* Quote to high schoolers */}
            {activeStory.quoteToHighSchoolers && (
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-6 rounded-2xl">
                <div className="text-xs font-bold uppercase tracking-widest text-amber-100 mb-2">給其他高中生的真心話</div>
                <p className="text-sm md:text-base font-bold leading-relaxed">
                  "{activeStory.quoteToHighSchoolers}"
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
