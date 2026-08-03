import React, { useState } from 'react';
import { 
  Plus, Edit3, Trash2, Search, BookOpen, Tag, 
  Sparkles, CheckCircle2, FileText, Layers, ExternalLink 
} from 'lucide-react';
import { Resource } from '../../types';
import { getStoredResources, saveStoredResources } from '../../lib/dataStore';

interface ArticleManagerProps {
  resources: Resource[];
  setResources: React.Dispatch<React.SetStateAction<Resource[]>>;
}

export default function ArticleManager({ resources, setResources }: ArticleManagerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<Partial<Resource> | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('全部分類');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const categories = ['全部分類', 'Canva與簡報', '升學與科系探索', '學習方法', '跨校社群與活動', '履歷與備審'];

  const filteredResources = selectedCategory === '全部分類'
    ? resources
    : resources.filter(r => r.category === selectedCategory);

  const handleOpenModal = (res?: Resource) => {
    if (res) {
      setEditingResource({ ...res });
    } else {
      setEditingResource({
        id: `res-${Date.now()}`,
        title: '',
        category: 'Canva與簡報',
        summary: '',
        format: '文章',
        readTime: '5 分鐘',
        publishDate: new Date().toISOString().split('T')[0],
        downloadUrl: '',
        keyTakeaways: ['第一重點結論', '第二核心方法'],
        content: `## 簡介\n這裡輸入文章的詳細段落內容...\n\n### 實用工具推薦\n- Canva 簡報模組\n- AI 輔助架構`,
        tags: ['簡報設計', '實用範本'],
        isFeatured: false,
        isHomepageRecommended: true
      });
    }
    setModalOpen(true);
  };

  const confirmDelete = () => {
    if (!deleteTargetId) return;
    const updated = resources.filter(r => r.id !== deleteTargetId);
    setResources(updated);
    saveStoredResources(updated);
    setDeleteTargetId(null);
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingResource || !editingResource.title) return;

    let updated: Resource[];
    const exists = resources.some(r => r.id === editingResource.id);
    if (exists) {
      updated = resources.map(r => r.id === editingResource.id ? (editingResource as Resource) : r);
    } else {
      updated = [editingResource as Resource, ...resources];
    }

    setResources(updated);
    saveStoredResources(updated);
    setModalOpen(false);
    setEditingResource(null);
    setSuccessToast('✅ 文章與資源儲存成功！');
    setTimeout(() => setSuccessToast(null), 4000);
  };

  return (
    <div className="space-y-6">
      {successToast && (
        <div className="p-4 bg-emerald-50 border-2 border-emerald-500 rounded-2xl text-emerald-800 text-xs font-bold flex items-center justify-between shadow-xs">
          <span className="flex items-center gap-2"><CheckCircle2 size={18} /> {successToast}</span>
          <button onClick={() => setSuccessToast(null)} className="text-emerald-700 hover:text-emerald-900 font-black">×</button>
        </div>
      )}
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-white rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222]">
        <div>
          <h2 className="text-base font-black text-[#222222]">文章與學習資源 (Notion-style CMS)</h2>
          <p className="text-xs text-gray-500 font-medium">整理 18 學群解密、Canva 簡報教學、AI 備審筆記與活動教材</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold text-white bg-[#FD7192] hover:bg-[#e05677] border border-[#222222] rounded-xl shadow-xs transition-all"
        >
          <Plus size={16} /> 新增文章 / 資源 (New Article)
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border shrink-0 ${
              selectedCategory === cat
                ? 'bg-[#222222] text-white border-[#222222]'
                : 'bg-white text-gray-700 border-[#E7E7E7] hover:border-gray-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Resources Table/Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((res) => (
          <div key={res.id} className="bg-white rounded-2xl border border-[#E7E7E7] hover:border-[#222222] shadow-xs hover:shadow-md transition-all flex flex-col p-5">
            <div className="flex items-center justify-between mb-3 text-xs font-bold">
              <span className="px-2.5 py-1 bg-[#64EEEF]/30 text-[#222222] border border-[#64EEEF] rounded-lg">
                {res.category}
              </span>
              <span className="text-gray-400">{res.readTime || '3 分鐘'}</span>
            </div>

            <h3 className="text-base font-black text-[#222222] mb-2 leading-snug line-clamp-1">
              {res.title}
            </h3>

            <p className="text-xs text-gray-500 font-medium line-clamp-2 leading-relaxed mb-4">
              {res.summary}
            </p>

            <div className="flex items-center gap-1.5 flex-wrap mb-4">
              {(res.tags || []).map((t, idx) => (
                <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-bold rounded">
                  #{t}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-auto pt-4 border-t border-[#E7E7E7] flex items-center justify-between">
              <span className="text-[11px] font-bold text-gray-400">{res.publishDate}</span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenModal(res)}
                  className="px-3 py-1.5 bg-[#FCCE02] hover:bg-[#eac000] text-[#222222] text-xs font-extrabold rounded-xl border border-[#222222]"
                >
                  編輯文章
                </button>
                <button
                  onClick={() => setDeleteTargetId(res.id)}
                  title="刪除文章"
                  className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg border border-gray-200"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* NOTION-STYLE EDITOR MODAL */}
      {modalOpen && editingResource && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 relative border-2 border-[#222222] shadow-2xl space-y-4">
            <h2 className="text-lg font-black text-[#222222]">
              {resources.some(r => r.id === editingResource.id) ? '編輯 Notion 筆記與文章' : '發布全新 Notion 筆記'}
            </h2>

            <form onSubmit={handleSaveModal} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">文章標題 *</label>
                <input
                  type="text"
                  required
                  placeholder="輸入文章大標題..."
                  value={editingResource.title || ''}
                  onChange={(e) => setEditingResource({ ...editingResource, title: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-bold text-[#222222] focus:ring-2 focus:ring-[#FD7192]"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">選擇分類</label>
                  <select
                    value={editingResource.category || 'Canva與簡報'}
                    onChange={(e) => setEditingResource({ ...editingResource, category: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                  >
                    <option value="Canva與簡報">Canva與簡報</option>
                    <option value="升學與科系探索">升學與科系探索</option>
                    <option value="學習方法">學習方法</option>
                    <option value="跨校社群與活動">跨校社群與活動</option>
                    <option value="履歷與備審">履歷與備審</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">閱讀時間</label>
                  <input
                    type="text"
                    value={editingResource.readTime || '5 分鐘'}
                    onChange={(e) => setEditingResource({ ...editingResource, readTime: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">資源格式</label>
                  <input
                    type="text"
                    placeholder="文章 / PDF / Canva範本"
                    value={editingResource.format || '文章'}
                    onChange={(e) => setEditingResource({ ...editingResource, format: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">核心摘要 (Summary)</label>
                <textarea
                  rows={2}
                  value={editingResource.summary || ''}
                  onChange={(e) => setEditingResource({ ...editingResource, summary: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">關鍵重點與收穫 (Key Takeaways)</label>
                {(editingResource.keyTakeaways || []).map((kt, idx) => (
                  <div key={idx} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={kt}
                      onChange={(e) => {
                        const newKt = [...(editingResource.keyTakeaways || [])];
                        newKt[idx] = e.target.value;
                        setEditingResource({ ...editingResource, keyTakeaways: newKt });
                      }}
                      className="w-full px-3 py-1.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    const newKt = [...(editingResource.keyTakeaways || []), ''];
                    setEditingResource({ ...editingResource, keyTakeaways: newKt });
                  }}
                  className="px-3 py-1 bg-gray-100 text-[#222222] text-[11px] font-bold rounded-lg border border-gray-300"
                >
                  ＋ 新增重點
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">文章全文內容 (Markdown / Rich Text)</label>
                <textarea
                  rows={8}
                  value={editingResource.content || ''}
                  onChange={(e) => setEditingResource({ ...editingResource, content: e.target.value })}
                  className="w-full p-4 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-mono leading-relaxed focus:ring-2 focus:ring-[#FD7192]"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-bold text-[#222222]">
                  <input
                    type="checkbox"
                    checked={editingResource.isHomepageRecommended !== false}
                    onChange={(e) => setEditingResource({ ...editingResource, isHomepageRecommended: e.target.checked })}
                  />
                  在首頁「熱門學習資源」展示
                </label>

                <label className="flex items-center gap-2 text-xs font-bold text-[#222222]">
                  <input
                    type="checkbox"
                    checked={editingResource.isFeatured === true}
                    onChange={(e) => setEditingResource({ ...editingResource, isFeatured: e.target.checked })}
                  />
                  標記為精選推薦文章
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-6 border-t border-[#E7E7E7]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-xs font-extrabold rounded-xl border border-gray-300"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#FD7192] text-white text-xs font-extrabold rounded-xl border border-[#222222] shadow-xs"
                >
                  儲存文章
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTargetId && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 border-2 border-[#222222] shadow-[6px_6px_0_#222222] space-y-4 text-center">
            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-2xl border border-rose-300 flex items-center justify-center mx-auto">
              <Trash2 size={24} />
            </div>
            <div>
              <h3 className="text-base font-black text-[#222222]">確定要刪除這篇文章嗎？</h3>
              <p className="text-xs text-gray-500 font-medium mt-1">此操作無法復原，確認刪除？</p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTargetId(null)}
                className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-extrabold rounded-xl border border-gray-300"
              >
                取消
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold rounded-xl border border-[#222222] shadow-xs"
              >
                確定刪除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
