import React, { useState } from 'react';
import { Search, Globe, Eye, Save, CheckCircle2, Sparkles } from 'lucide-react';
import { SEOSetting } from '../../types';
import { getStoredSEOSettings, saveStoredSEOSettings } from '../../lib/dataStore';

export default function SEOManager() {
  const [seoList, setSeoList] = useState<SEOSetting[]>(getStoredSEOSettings());
  const [selectedPageId, setSelectedPageId] = useState<string>('home');
  const [toast, setToast] = useState(false);

  const pages = [
    { id: 'home', name: '首頁 (Home)' },
    { id: 'activities', name: '活動列表 (Activities)' },
    { id: 'resources', name: '學習資源 (Resources)' },
    { id: 'stories', name: '高中生故事 (Stories)' },
    { id: 'reviews', name: '活動回顧 (Reviews)' },
    { id: 'about', name: '關於我們 (About)' }
  ];

  const currentSetting = seoList.find(s => s.pageKey === selectedPageId) || {
    pageKey: selectedPageId,
    pageName: pages.find(p => p.id === selectedPageId)?.name || '頁面',
    path: `/${selectedPageId === 'home' ? '' : selectedPageId}`,
    metaTitle: '好試發聲 Haoshi Voice | 彰化與全台高中生學習與交流平台',
    metaDescription: '好試發聲是一個專為高中生打造的陪伴與探索平台。提供簡報設計、18學群升學科系、學習歷程檔案與跨校工作坊。',
    ogImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    slug: selectedPageId,
    index: true,
    canonicalUrl: `https://haoshi-youth.org/${selectedPageId === 'home' ? '' : selectedPageId}`
  };

  const handleFieldChange = (field: keyof SEOSetting, value: any) => {
    const updated = seoList.map(s => s.pageKey === selectedPageId ? { ...s, [field]: value } : s);
    if (!seoList.some(s => s.pageKey === selectedPageId)) {
      updated.push({ ...currentSetting, [field]: value });
    }
    setSeoList(updated);
  };

  const handleSave = () => {
    saveStoredSEOSettings(seoList);
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-white rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222]">
        <div>
          <h2 className="text-base font-black text-[#222222]">SEO 搜尋引擎優化與 Google 實時預覽</h2>
          <p className="text-xs text-gray-500 font-medium">設定各頁面標題 Meta Title、描述、OG 分享圖片與 Google 搜尋卡片預覽</p>
        </div>
        <div className="flex items-center gap-3">
          {toast && (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 animate-pulse">
              <CheckCircle2 size={16} /> 已成功儲存 SEO 設定！
            </span>
          )}
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold text-white bg-[#FD7192] hover:bg-[#e05677] border border-[#222222] rounded-xl shadow-xs transition-all"
          >
            <Save size={15} /> 儲存 SEO 設定
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: PAGE SELECTOR & FORM */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-[#E7E7E7] p-6 space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">選擇欲設定 SEO 的頁面</label>
              <select
                value={selectedPageId}
                onChange={(e) => setSelectedPageId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-extrabold text-[#222222]"
              >
                {pages.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">網頁搜尋標題 (Meta Title) *</label>
              <input
                type="text"
                value={currentSetting.metaTitle}
                onChange={(e) => handleFieldChange('metaTitle', e.target.value)}
                className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-bold text-[#222222] focus:ring-2 focus:ring-[#FD7192]"
              />
              <div className="mt-1 text-[11px] text-gray-400 font-medium">建議長度: 50-60 字元 (目前: {currentSetting.metaTitle.length} 字)</div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">網頁摘要描述 (Meta Description) *</label>
              <textarea
                rows={3}
                value={currentSetting.metaDescription}
                onChange={(e) => handleFieldChange('metaDescription', e.target.value)}
                className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium leading-relaxed"
              />
              <div className="mt-1 text-[11px] text-gray-400 font-medium">建議長度: 120-160 字元 (目前: {currentSetting.metaDescription.length} 字)</div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">社群分享圖片網址 (Open Graph Image URL)</label>
              <input
                type="text"
                value={currentSetting.ogImage || ''}
                onChange={(e) => handleFieldChange('ogImage', e.target.value)}
                className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="isIdx"
                checked={currentSetting.index !== false}
                onChange={(e) => handleFieldChange('index', e.target.checked)}
              />
              <label htmlFor="isIdx" className="text-xs font-extrabold text-[#222222]">允許 Google 搜尋引擎索引此頁面 (allow robots index)</label>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: LIVE SERP PREVIEW */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-[#E7E7E7] p-6 space-y-4">
            <h3 className="text-sm font-black text-[#222222] flex items-center gap-2 pb-3 border-b border-[#E7E7E7]">
              <Search size={16} className="text-[#FD7192]" /> Google 搜尋結果實時預覽 (SERP Snippet)
            </h3>
            
            {/* Google Result Box Simulation */}
            <div className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm space-y-1 font-sans">
              <div className="flex items-center gap-2 text-[12px] text-[#202124]">
                <div className="w-4 h-4 rounded-full bg-[#FD7192] text-white font-bold text-[9px] flex items-center justify-center">好</div>
                <div className="truncate">haoshi.tw › {selectedPageId}</div>
              </div>

              <div className="text-base text-[#1a0dab] font-normal hover:underline cursor-pointer leading-snug">
                {currentSetting.metaTitle}
              </div>

              <div className="text-xs text-[#4d5156] leading-relaxed font-normal">
                {currentSetting.metaDescription}
              </div>
            </div>

            {/* Social Share Preview Box */}
            <div className="pt-4 border-t border-[#E7E7E7] space-y-2">
              <div className="text-xs font-bold text-gray-500">LINE / FB 社群分享卡片預覽</div>
              <div className="bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] overflow-hidden">
                {currentSetting.ogImage && (
                  <img src={currentSetting.ogImage} alt="OG Preview" className="w-full h-36 object-cover" />
                )}
                <div className="p-3">
                  <div className="text-[10px] text-gray-400 uppercase font-mono">HAOSHI.TW</div>
                  <div className="text-xs font-bold text-[#222222] line-clamp-1">{currentSetting.metaTitle}</div>
                  <div className="text-[11px] text-gray-500 line-clamp-2 mt-0.5">{currentSetting.metaDescription}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
