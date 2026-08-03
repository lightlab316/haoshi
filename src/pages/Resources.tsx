import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { BookOpen, Clock, Tag, ArrowRight, CheckCircle, ExternalLink, Search, Sparkles, Filter } from 'lucide-react';
import { getStoredResources, getStoredActivities, ExtendedActivity } from '../lib/dataStore';
import { Resource, ResourceCategory } from '../types';

const CATEGORIES: { label: string; value: ResourceCategory | '全部' }[] = [
  { label: '全部資源', value: '全部' },
  { label: '升學與科系探索', value: '升學與科系探索' },
  { label: '學習歷程', value: '學習歷程' },
  { label: 'Canva與簡報', value: 'Canva與簡報' },
  { label: 'AI工具', value: 'AI工具' },
  { label: '時間管理', value: '時間管理' },
  { label: '學習方法', value: '學習方法' },
  { label: '活動教材', value: '活動教材' }
];

export default function Resources() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') as ResourceCategory | null;
  const articleParam = searchParams.get('article');

  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | '全部'>(categoryParam || '全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [resources, setResources] = useState<Resource[]>([]);
  const [activities, setActivities] = useState<ExtendedActivity[]>([]);
  const [activeArticle, setActiveArticle] = useState<Resource | null>(null);

  useEffect(() => {
    const resData = getStoredResources();
    setResources(resData);
    setActivities(getStoredActivities());

    if (articleParam) {
      const found = resData.find(r => r.id === articleParam);
      if (found) setActiveArticle(found);
    }
  }, [articleParam]);

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  const handleCategoryChange = (cat: ResourceCategory | '全部') => {
    setSelectedCategory(cat);
    if (cat === '全部') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const filteredResources = resources.filter(res => {
    const matchesCategory = selectedCategory === '全部' || res.category === selectedCategory;
    const matchesQuery = searchQuery === '' || 
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="bg-[#FAFDFD] min-h-screen py-12 md:py-20 text-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Banner */}
        <div className="bg-white border-2 border-[#222222] shadow-[6px_6px_0_#222222] rounded-3xl p-8 md:p-12 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#64EEEF]/20 text-[#222222] border border-[#64EEEF] text-xs font-extrabold rounded-full mb-4">
              <BookOpen size={14} className="text-[#FD7192]" /> 陪伴高中生的自學手冊
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-[#222222] mb-4 tracking-tight">
              學習資源專區
            </h1>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed mb-6">
              這裡為高中生整理備審學習歷程、Canva 簡報技巧、AI 工具應用與高中生存指南。<br className="hidden sm:block"/>
              無須繁瑣流程，隨查隨用，協助你在探索未來的路上更有自信。
            </p>

            {/* Search Bar */}
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="搜尋簡報、AI 工具、備審檔案技巧..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-[#222222] rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FD7192]"
              />
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => handleCategoryChange(cat.value)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all ${
                selectedCategory === cat.value
                  ? 'bg-[#FD7192] text-white border border-[#222222] shadow-xs'
                  : 'bg-white border border-[#E7E7E7] text-gray-700 hover:bg-gray-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Resources Grid */}
        {filteredResources.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-[#E7E7E7]">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-bold">目前沒有符合該分類的學習資源</p>
            <button 
              onClick={() => handleCategoryChange('全部')}
              className="mt-4 px-4 py-2 bg-[#FD7192] text-white rounded-xl text-xs font-extrabold border border-[#222222]"
            >
              查看全部資源
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((res) => (
              <div 
                key={res.id}
                className="bg-white rounded-2xl border border-[#E7E7E7] p-6 flex flex-col hover:border-[#222222] hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between text-xs font-bold mb-4">
                  <span className="px-3 py-1 bg-[#64EEEF]/20 text-[#222222] border border-[#64EEEF] rounded-lg">
                    {res.category}
                  </span>
                  <span className="text-gray-400 flex items-center gap-1">
                    <Clock size={12} /> {res.readTime}
                  </span>
                </div>

                <h2 className="text-lg font-black text-[#222222] mb-3 group-hover:text-[#FD7192] transition-colors leading-snug">
                  {res.title}
                </h2>

                <p className="text-xs sm:text-sm text-gray-600 font-medium line-clamp-2 leading-relaxed mb-4">
                  {res.summary}
                </p>

                {res.keyTakeaways && res.keyTakeaways.length > 0 && (
                  <div className="bg-[#FAFDFD] p-3 rounded-xl mb-6 space-y-1.5 border border-[#E7E7E7]">
                    <div className="text-[11px] font-extrabold text-[#FD7192] uppercase tracking-wider mb-1">重點精華</div>
                    {res.keyTakeaways.slice(0, 2).map((kt, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-xs text-gray-700 font-medium">
                        <CheckCircle size={14} className="text-[#FD7192] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{kt}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-auto pt-4 border-t border-[#E7E7E7] flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-medium">{res.publishDate}</span>
                  <Link
                    to={`/resources/${res.id}`}
                    className="inline-flex items-center px-4 py-2 bg-[#64EEEF] hover:bg-[#4edde0] text-[#222222] border border-[#222222] rounded-xl text-xs font-extrabold transition-colors shadow-xs"
                  >
                    閱讀完整文章 <ArrowRight size={14} className="ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
