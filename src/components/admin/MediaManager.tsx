import React, { useState } from 'react';
import { Image as ImageIcon, Plus, Copy, Trash2, CheckCircle2, ExternalLink } from 'lucide-react';
import { MediaItem } from '../../types';
import { getStoredMedia, saveStoredMedia } from '../../lib/dataStore';
import ImageUploadField from '../common/ImageUploadField';

interface MediaManagerProps {
  media: MediaItem[];
  setMedia: React.Dispatch<React.SetStateAction<MediaItem[]>>;
}

export default function MediaManager({ media, setMedia }: MediaManagerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [newMedia, setNewMedia] = useState<Partial<MediaItem>>({
    title: '',
    url: '',
    category: '活動現場',
    altText: ''
  });

  const categories = ['all', '活動現場', '首頁視覺', '文章教材', '高中生故事'];

  const filteredMedia = selectedCategory === 'all'
    ? media
    : media.filter(m => m.category === selectedCategory);

  const handleCopyLink = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const confirmDelete = () => {
    if (!deleteTargetId) return;
    const updated = media.filter(m => m.id !== deleteTargetId);
    setMedia(updated);
    saveStoredMedia(updated);
    setDeleteTargetId(null);
  };

  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedia.title || !newMedia.url) return;

    const item: MediaItem = {
      id: `media-${Date.now()}`,
      title: newMedia.title,
      url: newMedia.url,
      category: newMedia.category || '活動現場',
      altText: newMedia.altText || newMedia.title,
      uploadDate: new Date().toISOString().split('T')[0]
    };

    const updated = [item, ...media];
    setMedia(updated);
    saveStoredMedia(updated);
    setModalOpen(false);
    setNewMedia({ title: '', url: '', category: '活動現場', altText: '' });
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-white rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222]">
        <div>
          <h2 className="text-base font-black text-[#222222]">照片與媒體庫 (Media Gallery)</h2>
          <p className="text-xs text-gray-500 font-medium">集中管理活動側拍、Hero 圖片、文章插圖，支援一鍵複製圖片網址</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold text-white bg-[#FD7192] hover:bg-[#e05677] border border-[#222222] rounded-xl shadow-xs transition-all"
        >
          <Plus size={16} /> 新增照片資產 (Add Image)
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold border ${
              selectedCategory === cat
                ? 'bg-[#222222] text-white border-[#222222]'
                : 'bg-white text-gray-700 border-[#E7E7E7] hover:border-gray-400'
            }`}
          >
            {cat === 'all' ? '全部照片' : cat}
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {filteredMedia.map((m) => (
          <div key={m.id} className="bg-white rounded-2xl border border-[#E7E7E7] hover:border-[#222222] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group">
            <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
              <img src={m.url} alt={m.altText || m.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <span className="absolute top-2 left-2 px-2 py-0.5 bg-white/90 text-[#222222] text-[10px] font-extrabold rounded border border-[#222222]">
                {m.category}
              </span>
            </div>

            <div className="p-3 flex flex-col flex-1">
              <div className="text-xs font-black text-[#222222] truncate mb-1">{m.title}</div>
              <div className="text-[10px] text-gray-400 font-medium mb-3">{m.uploadDate}</div>

              <div className="mt-auto flex items-center justify-between gap-1 pt-2 border-t border-[#E7E7E7]">
                <button
                  onClick={() => handleCopyLink(m.url, m.id)}
                  className="flex-1 py-1 px-2 bg-gray-100 hover:bg-[#64EEEF]/30 text-[#222222] text-[11px] font-extrabold rounded-lg flex items-center justify-center gap-1 transition-colors"
                >
                  {copiedId === m.id ? (
                    <span className="text-emerald-600 flex items-center gap-1"><CheckCircle2 size={12} /> 已複製</span>
                  ) : (
                    <span className="flex items-center gap-1"><Copy size={12} /> 複製網址</span>
                  )}
                </button>
                <button
                  onClick={() => setDeleteTargetId(m.id)}
                  title="刪除照片"
                  className="p-1 text-gray-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border-2 border-[#222222] shadow-2xl space-y-4">
            <h2 className="text-base font-black text-[#222222]">新增照片網址至媒體庫</h2>
            <form onSubmit={handleAddMedia} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">照片標題 *</label>
                <input
                  type="text"
                  required
                  placeholder="2026 彰化簡報工作坊開場側拍"
                  value={newMedia.title}
                  onChange={(e) => setNewMedia({ ...newMedia, title: e.target.value })}
                  className="w-full px-3 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl font-medium"
                />
              </div>

              <div>
                <ImageUploadField
                  label="上傳照片檔案"
                  required
                  value={newMedia.url || ''}
                  onChange={(url) => setNewMedia({ ...newMedia, url })}
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">分類</label>
                <select
                  value={newMedia.category}
                  onChange={(e) => setNewMedia({ ...newMedia, category: e.target.value })}
                  className="w-full px-3 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl font-bold"
                >
                  <option value="活動現場">活動現場</option>
                  <option value="首頁視覺">首頁視覺</option>
                  <option value="文章教材">文章教材</option>
                  <option value="高中生故事">高中生故事</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#E7E7E7]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 font-extrabold rounded-xl"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#FD7192] text-white font-extrabold rounded-xl border border-[#222222]"
                >
                  確定新增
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
              <h3 className="text-base font-black text-[#222222]">確定要刪除這張照片資產嗎？</h3>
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
