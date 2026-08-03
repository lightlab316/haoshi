import React, { useState } from 'react';
import { Save, ArrowUp, ArrowDown, Eye, EyeOff, Sparkles, CheckCircle2, RotateCcw } from 'lucide-react';
import { HomepageConfig, HomepageBlock } from '../../types';
import { getStoredHomepageConfig, saveStoredHomepageConfig } from '../../lib/dataStore';
import ImageUploadField from '../common/ImageUploadField';

export default function HomepageManager() {
  const [config, setConfig] = useState<HomepageConfig>(getStoredHomepageConfig());
  const [savedToast, setSavedToast] = useState(false);

  const handleHeroChange = (field: keyof HomepageConfig, value: any) => {
    setConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const toggleBlockEnabled = (blockKey: string) => {
    setConfig(prev => ({
      ...prev,
      blocks: prev.blocks.map(b => b.key === blockKey ? { ...b, enabled: !b.enabled } : b)
    }));
  };

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    const newBlocks = [...config.blocks];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newBlocks.length) return;

    // Swap block order values
    const tempOrder = newBlocks[index].order;
    newBlocks[index].order = newBlocks[targetIndex].order;
    newBlocks[targetIndex].order = tempOrder;

    // Sort by order
    newBlocks.sort((a, b) => a.order - b.order);

    setConfig(prev => ({
      ...prev,
      blocks: newBlocks
    }));
  };

  const handleSave = () => {
    saveStoredHomepageConfig(config);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Save Action Banner */}
      <div className="flex items-center justify-between p-4 bg-white rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222]">
        <div>
          <h2 className="text-sm font-black text-[#222222]">首頁動態架構與 Hero 主視覺設定</h2>
          <p className="text-xs text-gray-500 font-medium">即時調整首頁區塊順序、顯示隱藏與 Hero 文案</p>
        </div>
        <div className="flex items-center gap-3">
          {savedToast && (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 animate-pulse">
              <CheckCircle2 size={16} /> 已成功儲存變更！
            </span>
          )}
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold text-white bg-[#FD7192] hover:bg-[#e05677] border border-[#222222] rounded-xl shadow-xs transition-all"
          >
            <Save size={15} /> 儲存首頁設定
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: HERO BUILDER */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-[#E7E7E7] p-6 space-y-5">
            <h3 className="text-sm font-black text-[#222222] uppercase tracking-wider pb-3 border-b border-[#E7E7E7] flex items-center gap-2">
              <Sparkles size={16} className="text-[#FD7192]" /> 網站 Logo 圖片設定 (Custom Site Logo)
            </h3>
            <ImageUploadField
              label="上傳或貼上自訂 Logo 圖片 URL (留空則使用預設好試發聲徽章)"
              value={config.logoImageUrl || ''}
              onChange={(url) => handleHeroChange('logoImageUrl', url)}
            />
          </div>

          <div className="bg-white rounded-2xl border border-[#E7E7E7] p-6 space-y-5">
            <h3 className="text-sm font-black text-[#222222] uppercase tracking-wider pb-3 border-b border-[#E7E7E7] flex items-center gap-2">
              <Sparkles size={16} className="text-[#FD7192]" /> Hero 主視覺與 Banner 文案
            </h3>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Hero 頂部 Badge 標籤</label>
              <input
                type="text"
                value={config.heroBadge}
                onChange={(e) => handleHeroChange('heroBadge', e.target.value)}
                className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FD7192]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Hero 主要大標題</label>
                <input
                  type="text"
                  value={config.heroTitle}
                  onChange={(e) => handleHeroChange('heroTitle', e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FD7192]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">黃色底線強烈文字 (Highlight)</label>
                <input
                  type="text"
                  value={config.heroHighlight}
                  onChange={(e) => handleHeroChange('heroHighlight', e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FD7192]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Hero 副標題與說明文字</label>
              <textarea
                rows={3}
                value={config.heroSubtitle}
                onChange={(e) => handleHeroChange('heroSubtitle', e.target.value)}
                className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FD7192]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">主按鈕文字 (CTA 1)</label>
                <input
                  type="text"
                  value={config.primaryBtnText}
                  onChange={(e) => handleHeroChange('primaryBtnText', e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FD7192]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">主按鈕連結 (URL)</label>
                <input
                  type="text"
                  value={config.primaryBtnUrl}
                  onChange={(e) => handleHeroChange('primaryBtnUrl', e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FD7192]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">次要按鈕文字 (CTA 2)</label>
                <input
                  type="text"
                  value={config.secondaryBtnText}
                  onChange={(e) => handleHeroChange('secondaryBtnText', e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FD7192]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">次要按鈕連結 (URL)</label>
                <input
                  type="text"
                  value={config.secondaryBtnUrl}
                  onChange={(e) => handleHeroChange('secondaryBtnUrl', e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FD7192]"
                />
              </div>
            </div>

            <div>
              <ImageUploadField
                label="Hero 圖片檔案上傳 (Cover Image)"
                value={config.heroImage}
                onChange={(url) => handleHeroChange('heroImage', url)}
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: HOMEPAGE BLOCK REORDERING & TOGGLE */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-[#E7E7E7] p-6">
            <h3 className="text-sm font-black text-[#222222] uppercase tracking-wider pb-3 border-b border-[#E7E7E7]">
              首頁版塊順序與開關 (Drag & Sort Blocks)
            </h3>
            <p className="text-xs text-gray-500 font-medium my-3">
              點擊箭頭即可即時調整首頁各模組的顯示順序，或開關特定板塊。
            </p>

            <div className="space-y-3 mt-4">
              {config.blocks.map((block, idx) => (
                <div
                  key={block.key}
                  className={`p-4 rounded-xl border transition-all flex items-center justify-between ${
                    block.enabled 
                      ? 'bg-white border-[#222222] shadow-xs' 
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#E7E7E7] text-[#222222] font-black text-xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="text-xs font-extrabold text-[#222222]">{block.name}</div>
                      <div className="text-[10px] text-gray-400 uppercase font-mono">{block.key}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Up / Down Controls */}
                    <button
                      disabled={idx === 0}
                      onClick={() => moveBlock(idx, 'up')}
                      className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-100 disabled:opacity-30"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      disabled={idx === config.blocks.length - 1}
                      onClick={() => moveBlock(idx, 'down')}
                      className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-100 disabled:opacity-30"
                    >
                      <ArrowDown size={14} />
                    </button>

                    {/* Enable / Disable Toggle */}
                    <button
                      onClick={() => toggleBlockEnabled(block.key)}
                      className={`p-1.5 rounded-lg border ${
                        block.enabled 
                          ? 'bg-emerald-50 text-emerald-600 border-emerald-300' 
                          : 'bg-rose-50 text-rose-600 border-rose-300'
                      }`}
                    >
                      {block.enabled ? <Eye size={14} /> : <EyeOff size={14} />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
