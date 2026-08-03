import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Compass, Sparkles, Users, Layers, Star, CheckCircle } from 'lucide-react';
import { getStoredActivities, getStoredResources, getStoredStories, getStoredReviews, getStoredHomepageConfig, ExtendedActivity } from '../lib/dataStore';
import { Resource, Story, Review, HomepageConfig } from '../types';
import { LogoIcon } from '../components/Logo';

export default function Home() {
  const [activitiesList, setActivitiesList] = useState<ExtendedActivity[]>([]);
  const [resourcesList, setResourcesList] = useState<Resource[]>([]);
  const [storiesList, setStoriesList] = useState<Story[]>([]);
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [hpConfig, setHpConfig] = useState<HomepageConfig>(getStoredHomepageConfig());
  const [activeStoryModal, setActiveStoryModal] = useState<Story | null>(null);

  useEffect(() => {
    setActivitiesList(getStoredActivities());
    setResourcesList(getStoredResources());
    setStoriesList(getStoredStories());
    setReviewsList(getStoredReviews());
    setHpConfig(getStoredHomepageConfig());
  }, []);

  const recentActivities = activitiesList.filter(a => a.isHomepageRecommended !== false).slice(0, 3);
  const hotResources = resourcesList.filter(r => r.isHomepageRecommended !== false).slice(0, 4);
  const featuredStories = storiesList.filter(s => s.isHomepageRecommended !== false).slice(0, 3);
  const latestReviews = reviewsList.filter(rev => rev.isHomepageRecommended !== false).slice(0, 3);

  // Sorted active blocks
  const activeBlocks = [...hpConfig.blocks]
    .filter(b => b.enabled)
    .sort((a, b) => a.order - b.order);

  const renderBlock = (blockKey: string) => {
    switch (blockKey) {
      case 'hero':
        return (
          <section key="hero" className="relative pt-16 pb-24 md:pt-24 md:pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="absolute top-12 right-12 opacity-25 pointer-events-none hidden lg:block">
              <LogoIcon className="w-56 h-56" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 flex flex-col justify-center max-w-2xl z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#64EEEF]/20 text-[#222222] border border-[#64EEEF] text-xs font-extrabold rounded-full mb-8 w-fit shadow-xs">
                  <Sparkles size={14} className="text-[#FD7192]" /> {hpConfig.heroBadge}
                </div>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#222222] leading-[1.15] mb-8 tracking-tight">
                  {hpConfig.heroTitle}<br />
                  <span className="relative inline-block mt-2">
                    <span className="relative z-10">{hpConfig.heroHighlight}</span>
                    <span className="absolute bottom-1.5 left-0 w-full h-4 bg-[#FCCE02]/80 -z-0 rounded-sm"></span>
                  </span>
                </h1>
                
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-10 font-medium max-w-xl">
                  {hpConfig.heroSubtitle}
                </p>
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <Link 
                    to={hpConfig.primaryBtnUrl}
                    className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-3.5 text-base font-extrabold text-white bg-[#FD7192] hover:bg-[#e05677] transition-all rounded-xl border-2 border-[#222222] shadow-[4px_4px_0_#222222] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#222222]"
                  >
                    {hpConfig.primaryBtnText} <ArrowRight size={18} className="ml-2" />
                  </Link>
                  <Link 
                    to={hpConfig.secondaryBtnUrl}
                    className="w-full sm:w-auto inline-flex justify-center items-center px-7 py-3.5 text-base font-bold text-[#222222] bg-white hover:bg-gray-100 border-2 border-[#222222] transition-colors rounded-xl shadow-[3px_3px_0_#E7E7E7]"
                  >
                    {hpConfig.secondaryBtnText}
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 relative w-full aspect-[4/3] sm:aspect-[16/11]">
                <div className="relative z-10 w-full h-full bg-white p-3 rounded-2xl border-2 border-[#222222] shadow-[8px_8px_0_#222222]">
                  <img 
                    src={hpConfig.heroImage} 
                    alt="好試發聲活動現場 - 高中生夥伴交流"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>

                <div className="absolute -bottom-5 -left-5 z-20 bg-white p-4 rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222] hidden sm:flex items-center gap-3 max-w-xs">
                  <div className="w-10 h-10 rounded-xl bg-[#64EEEF] border border-[#222222] flex items-center justify-center font-black text-[#222222] shrink-0">
                    <Star size={20} fill="#FCCE02" className="text-[#222222]" />
                  </div>
                  <div className="text-xs">
                    <div className="font-extrabold text-[#222222]">跨校探索社群</div>
                    <div className="text-gray-500 font-medium">在陪伴中看見自己的可能性</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'activities':
        return (
          <section key="activities" className="py-20 md:py-28 bg-white border-y border-[#E7E7E7]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 pb-4 border-b border-[#E7E7E7]">
                <div>
                  <span className="text-xs font-extrabold text-[#FD7192] uppercase tracking-widest block mb-1">Upcoming Events</span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#222222] tracking-tight">近期活動</h2>
                </div>
                <Link to="/activities" className="inline-flex items-center text-sm font-bold text-[#FD7192] hover:underline">
                  查看更多活動 <ArrowRight size={16} className="ml-1.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {recentActivities.map((act) => (
                  <div key={act.id} className="group bg-white rounded-2xl border border-[#E7E7E7] hover:border-gray-400 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 border-b border-[#E7E7E7]">
                      <img 
                        src={act.coverImage} 
                        alt={act.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span className="px-3 py-1 bg-[#FD7192] text-white text-xs font-extrabold rounded-lg shadow-xs">
                          {act.status}
                        </span>
                        <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-[#222222] border border-[#222222] text-xs font-bold rounded-lg shadow-xs">
                          {act.type}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#FD7192] mb-2">
                        <Calendar size={14} /> {act.date}
                      </div>
                      <h3 className="text-lg font-black text-[#222222] mb-3 leading-snug group-hover:text-[#FD7192] transition-colors">
                        {act.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 font-medium mb-6 line-clamp-2 leading-relaxed">
                        {act.purpose}
                      </p>
                      
                      <div className="mt-auto pt-4 border-t border-[#E7E7E7] flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-500">{act.format}</span>
                        <Link 
                          to={`/activities/${act.id}`}
                          className="inline-flex items-center px-4 py-2 text-xs font-extrabold text-[#222222] bg-[#64EEEF] hover:bg-[#4edde0] border border-[#222222] transition-colors rounded-xl shadow-xs"
                        >
                          立即查看
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'pillars':
        return (
          <section key="pillars" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-extrabold text-[#FD7192] uppercase tracking-widest block mb-2">Four Pillars</span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#222222] tracking-tight mb-4">我們提供什麼？</h2>
              <p className="text-sm sm:text-base text-gray-600 font-medium">
                圍繞高中生成長所需的四大核心方向，提供知識資源與陪伴探索。
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: '學習能力',
                  desc: 'Canva 與簡報設計、AI 工具應用、高效筆記與表達溝通。',
                  categoryFilter: 'Canva與簡報',
                  icon: <Layers className="w-7 h-7 text-[#222222]" />,
                  colorBg: 'bg-[#64EEEF]/30'
                },
                {
                  title: '升學探索',
                  desc: '18 學群解密、大學科系選擇、學習歷程檔案整理。',
                  categoryFilter: '升學與科系探索',
                  icon: <Compass className="w-7 h-7 text-[#222222]" />,
                  colorBg: 'bg-[#FCCE02]/30'
                },
                {
                  title: '交流陪伴',
                  desc: '跨校高中生夥伴結識、學長姐實戰經歷沙龍對談。',
                  categoryFilter: '活動教材',
                  icon: <Users className="w-7 h-7 text-[#222222]" />,
                  colorBg: 'bg-[#FD7192]/20'
                },
                {
                  title: '青年成長',
                  desc: '特質牌卡發掘、專案企劃力、自信與領導思維。',
                  categoryFilter: '學習方法',
                  icon: <Sparkles className="w-7 h-7 text-[#222222]" />,
                  colorBg: 'bg-gray-200'
                }
              ].map((pillar, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl border border-[#E7E7E7] shadow-sm hover:shadow-md transition-all flex flex-col">
                  <div className={`w-14 h-14 rounded-2xl ${pillar.colorBg} border border-[#222222] flex items-center justify-center mb-6 shadow-xs`}>
                    {pillar.icon}
                  </div>
                  <h3 className="text-xl font-black text-[#222222] mb-3">{pillar.title}</h3>
                  <p className="text-sm text-gray-600 font-medium leading-relaxed mb-6">
                    {pillar.desc}
                  </p>
                  <Link 
                    to={`/resources?category=${encodeURIComponent(pillar.categoryFilter)}`}
                    className="mt-auto inline-flex items-center text-xs font-bold text-[#FD7192] hover:underline"
                  >
                    查看相關資源 <ArrowRight size={14} className="ml-1" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        );

      case 'resources':
        return (
          <section key="resources" className="py-20 md:py-28 bg-white border-y border-[#E7E7E7]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 pb-4 border-b border-[#E7E7E7]">
                <div>
                  <span className="text-xs font-extrabold text-[#FD7192] uppercase tracking-widest block mb-1">Knowledge Base</span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#222222] tracking-tight">熱門學習資源</h2>
                </div>
                <Link to="/resources" className="inline-flex items-center text-sm font-bold text-[#FD7192] hover:underline">
                  查看全部學習資源 <ArrowRight size={16} className="ml-1.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {hotResources.map((res) => (
                  <Link 
                    key={res.id} 
                    to={`/resources/${res.id}`}
                    className="group bg-[#FAFDFD] p-6 rounded-2xl border border-[#E7E7E7] hover:border-[#222222] hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="flex items-center justify-between text-xs font-bold mb-4">
                      <span className="px-2.5 py-1 bg-[#64EEEF]/30 text-[#222222] border border-[#64EEEF] rounded-lg">
                        {res.category}
                      </span>
                      <span className="text-gray-400">{res.readTime}</span>
                    </div>
                    
                    <h3 className="text-base font-black text-[#222222] mb-3 group-hover:text-[#FD7192] transition-colors leading-snug">
                      {res.title}
                    </h3>
                    
                    <p className="text-xs text-gray-600 font-medium line-clamp-2 leading-relaxed mb-6">
                      {res.summary}
                    </p>

                    <div className="mt-auto pt-4 border-t border-[#E7E7E7] flex items-center justify-between text-xs font-bold text-[#FD7192]">
                      <span>閱讀單頁文章</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );

      case 'stories':
        return (
          <section key="stories" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 pb-4 border-b border-[#E7E7E7]">
              <div>
                <span className="text-xs font-extrabold text-[#FD7192] uppercase tracking-widest block mb-1">Student Stories</span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#222222] tracking-tight">高中生故事</h2>
              </div>
              <Link to="/stories" className="inline-flex items-center text-sm font-bold text-[#FD7192] hover:underline">
                閱讀更多故事 <ArrowRight size={16} className="ml-1.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredStories.map((story) => (
                <div key={story.id} className="bg-white p-6 rounded-2xl border border-[#E7E7E7] shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div>
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-6 bg-gray-100 border border-[#E7E7E7]">
                      <img src={story.coverImage} alt={story.title} className="w-full h-full object-cover" />
                      <div className="absolute top-3 left-3 px-3 py-1 bg-white/95 backdrop-blur-sm border border-[#222222] rounded-lg text-xs font-extrabold text-[#222222] shadow-xs">
                        {story.schoolGrade || story.role}
                      </div>
                    </div>

                    <div className="text-[#FD7192] font-bold text-base mb-3 leading-relaxed">
                      「{story.quote}」
                    </div>

                    <h3 className="text-lg font-black text-[#222222] mb-3 leading-snug">
                      {story.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 font-medium line-clamp-2 leading-relaxed mb-6">
                      {story.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E7E7E7] flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-700">{story.author} ({story.schoolGrade || '高中生'})</span>
                    <button 
                      onClick={() => setActiveStoryModal(story)}
                      className="px-3.5 py-1.5 text-xs font-extrabold text-[#222222] bg-[#FCCE02] hover:bg-[#eac000] border border-[#222222] transition-colors rounded-xl shadow-xs"
                    >
                      閱讀全文
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );

      case 'reviews':
        return (
          <section key="reviews" className="py-20 md:py-28 bg-white border-y border-[#E7E7E7]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 pb-4 border-b border-[#E7E7E7]">
                <div>
                  <span className="text-xs font-extrabold text-[#FD7192] uppercase tracking-widest block mb-1">Event Retrospectives</span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#222222] tracking-tight">最新活動回顧</h2>
                </div>
                <Link to="/reviews" className="inline-flex items-center text-sm font-bold text-[#FD7192] hover:underline">
                  查看完整回顧 <ArrowRight size={16} className="ml-1.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {latestReviews.map((rev) => (
                  <div key={rev.id} className="group flex flex-col bg-[#FAFDFD] rounded-2xl overflow-hidden border border-[#E7E7E7] hover:border-gray-400 transition-all shadow-sm">
                    <div className="aspect-[16/10] overflow-hidden bg-gray-100 border-b border-[#E7E7E7]">
                      <img 
                        src={rev.images[0]} 
                        alt={rev.activityTitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="text-xs font-extrabold text-[#FD7192] mb-2">{rev.date} • {rev.location}</div>
                      <h3 className="text-lg font-black text-[#222222] mb-3 leading-snug">{rev.activityTitle}</h3>
                      <p className="text-xs sm:text-sm text-gray-600 font-medium line-clamp-2 leading-relaxed mb-4">
                        {rev.storyContent || rev.content}
                      </p>
                      
                      {rev.results && rev.results.length > 0 && (
                        <div className="mt-auto pt-3 border-t border-[#E7E7E7] text-xs text-gray-700 font-medium">
                          💡 收穫：{rev.results[0]}
                        </div>
                      )}

                      <div className="mt-4 pt-3 flex justify-end">
                        <Link to="/reviews" className="text-xs font-extrabold text-[#FD7192] hover:underline inline-flex items-center gap-1">
                          閱讀故事細節 <ArrowRight size={12} />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'about':
        return (
          <section key="about" className="py-20 md:py-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="bg-white border-2 border-[#222222] shadow-[6px_6px_0_#222222] rounded-3xl p-8 md:p-14 text-center relative overflow-hidden">
              <div className="max-w-2xl mx-auto space-y-6">
                <span className="text-xs font-extrabold text-[#FD7192] uppercase tracking-widest block">About Haoshi</span>
                <h2 className="text-2xl sm:text-4xl font-black text-[#222222]">關於好試發聲</h2>
                
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium">
                  我們是一群來自彰化與全台夥伴的青年團隊，希望透過長期的陪伴與工作坊，讓高中生也能擁有更多探索未來、表達自我的機會。
                </p>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium">
                  好試發聲不是宣傳性的機構官網，而是一個真誠陪伴高中生成長的學習交流平台。我們提供簡報設計、升學科系、學習歷程與活動資源，陪伴你在高中歲月找到屬於自己的亮點。
                </p>

                <div className="pt-4">
                  <Link 
                    to="/about"
                    className="inline-flex items-center px-8 py-3.5 text-sm font-extrabold text-white bg-[#FD7192] hover:bg-[#e05677] transition-all rounded-xl border-2 border-[#222222] shadow-[3px_3px_0_#222222]"
                  >
                    閱讀更多我們的理念 <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col bg-[#FAFDFD] text-[#222222]">
      {activeBlocks.map(block => renderBlock(block.key))}

      {/* STORY MODAL */}
      {activeStoryModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative border-2 border-[#222222] shadow-2xl">
            <button 
              onClick={() => setActiveStoryModal(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-[#222222] font-bold text-xl w-8 h-8 flex items-center justify-center rounded-full bg-[#E7E7E7]"
            >
              ✕
            </button>
            <div className="flex items-center gap-2 text-xs font-bold text-[#FD7192] mb-2">
              <span>{activeStoryModal.schoolGrade || activeStoryModal.role}</span>
              <span>•</span>
              <span>{activeStoryModal.author}</span>
            </div>
            <h2 className="text-2xl font-black text-[#222222] mb-4">{activeStoryModal.title}</h2>
            
            {activeStoryModal.quoteToHighSchoolers && (
              <div className="p-4 bg-[#64EEEF]/20 border-l-4 border-[#64EEEF] text-[#222222] text-sm font-bold rounded-r-xl mb-6">
                {activeStoryModal.quoteToHighSchoolers}
              </div>
            )}

            {activeStoryModal.coverImage && (
              <img src={activeStoryModal.coverImage} alt={activeStoryModal.title} className="w-full h-56 object-cover rounded-xl mb-6 border border-[#E7E7E7]" />
            )}
            
            <div className="text-sm text-gray-700 leading-relaxed space-y-4 whitespace-pre-wrap font-medium">
              {activeStoryModal.content}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

