import React, { useState } from 'react';
import { Plus, Edit3, Trash2, UserCheck, Sparkles, Quote, CheckCircle2 } from 'lucide-react';
import { Story } from '../../types';
import { getStoredStories, saveStoredStories } from '../../lib/dataStore';
import ImageUploadField from '../common/ImageUploadField';

interface StoryManagerProps {
  stories: Story[];
  setStories: React.Dispatch<React.SetStateAction<Story[]>>;
}

export default function StoryManager({ stories, setStories }: StoryManagerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<Partial<Story> | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleOpenModal = (st?: Story) => {
    if (st) {
      setEditingStory({ ...st });
    } else {
      setEditingStory({
        id: `story-${Date.now()}`,
        author: '',
        schoolGrade: '彰化高中 高二',
        role: '工作坊學員',
        title: '',
        quote: '',
        summary: '',
        content: '',
        quoteToHighSchoolers: '',
        coverImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
        isHomepageRecommended: true
      });
    }
    setModalOpen(true);
  };

  const confirmDelete = () => {
    if (!deleteTargetId) return;
    const updated = stories.filter(s => s.id !== deleteTargetId);
    setStories(updated);
    saveStoredStories(updated);
    setDeleteTargetId(null);
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStory || !editingStory.title) return;

    let updated: Story[];
    const exists = stories.some(s => s.id === editingStory.id);
    if (exists) {
      updated = stories.map(s => s.id === editingStory.id ? (editingStory as Story) : s);
    } else {
      updated = [editingStory as Story, ...stories];
    }

    setStories(updated);
    saveStoredStories(updated);
    setModalOpen(false);
    setEditingStory(null);
    setSuccessToast('✅ 故事牆資料儲存成功！');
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
          <h2 className="text-base font-black text-[#222222]">高中生故事牆 (Student Stories)</h2>
          <p className="text-xs text-gray-500 font-medium">展示真實高中生參與夥伴對談、工作坊後的轉變與對學弟妹的話</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold text-white bg-[#FD7192] hover:bg-[#e05677] border border-[#222222] rounded-xl shadow-xs transition-all"
        >
          <Plus size={16} /> 新增高中生故事 (New Story)
        </button>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.map((st) => (
          <div key={st.id} className="bg-white rounded-2xl border border-[#E7E7E7] hover:border-[#222222] shadow-xs hover:shadow-md transition-all flex flex-col p-5">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-gray-100 border border-[#E7E7E7]">
              <img src={st.coverImage} alt={st.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 border border-[#222222] rounded-md text-[10px] font-extrabold text-[#222222]">
                {st.schoolGrade || st.role}
              </div>
            </div>

            <div className="text-[#FD7192] font-bold text-xs mb-2 leading-relaxed">
              「{st.quote}」
            </div>

            <h3 className="text-base font-black text-[#222222] mb-2 leading-snug line-clamp-1">
              {st.title}
            </h3>

            <p className="text-xs text-gray-500 font-medium line-clamp-2 leading-relaxed mb-4">
              {st.summary}
            </p>

            <div className="mt-auto pt-4 border-t border-[#E7E7E7] flex items-center justify-between">
              <span className="text-xs font-bold text-gray-700">{st.author}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenModal(st)}
                  className="px-3 py-1.5 bg-[#FCCE02] hover:bg-[#eac000] text-[#222222] text-xs font-extrabold rounded-xl border border-[#222222]"
                >
                  編輯故事
                </button>
                <button
                  onClick={() => setDeleteTargetId(st.id)}
                  title="刪除故事"
                  className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg border border-gray-200"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {modalOpen && editingStory && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative border-2 border-[#222222] shadow-2xl space-y-4">
            <h2 className="text-lg font-black text-[#222222]">
              {stories.some(s => s.id === editingStory.id) ? '編輯高中生故事' : '新增高中生故事'}
            </h2>

            <form onSubmit={handleSaveModal} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">作者姓名 / 暱稱 *</label>
                  <input
                    type="text"
                    required
                    value={editingStory.author || ''}
                    onChange={(e) => setEditingStory({ ...editingStory, author: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">學校與年級</label>
                  <input
                    type="text"
                    placeholder="彰化高中 高二"
                    value={editingStory.schoolGrade || ''}
                    onChange={(e) => setEditingStory({ ...editingStory, schoolGrade: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">故事主標題 *</label>
                <input
                  type="text"
                  required
                  value={editingStory.title || ''}
                  onChange={(e) => setEditingStory({ ...editingStory, title: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">精選名言句 (Quote)</label>
                <input
                  type="text"
                  placeholder="在陪伴中，我第一次覺得自己的聲音能被認真對待"
                  value={editingStory.quote || ''}
                  onChange={(e) => setEditingStory({ ...editingStory, quote: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">對學弟妹鼓勵的話 (Quote to High Schoolers)</label>
                <input
                  type="text"
                  placeholder="勇敢踏出第一步，探索比想像中更精彩！"
                  value={editingStory.quoteToHighSchoolers || ''}
                  onChange={(e) => setEditingStory({ ...editingStory, quoteToHighSchoolers: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">故事摘要 (Summary)</label>
                <textarea
                  rows={2}
                  value={editingStory.summary || ''}
                  onChange={(e) => setEditingStory({ ...editingStory, summary: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">完整故事內容 (Full Story Content)</label>
                <textarea
                  rows={6}
                  value={editingStory.content || ''}
                  onChange={(e) => setEditingStory({ ...editingStory, content: e.target.value })}
                  className="w-full p-4 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium leading-relaxed"
                />
              </div>

              <div>
                <ImageUploadField
                  label="封面照片檔案上傳"
                  value={editingStory.coverImage || ''}
                  onChange={(coverImage) => setEditingStory({ ...editingStory, coverImage })}
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="storyHpRec"
                  checked={editingStory.isHomepageRecommended !== false}
                  onChange={(e) => setEditingStory({ ...editingStory, isHomepageRecommended: e.target.checked })}
                />
                <label htmlFor="storyHpRec" className="text-xs font-extrabold text-[#222222]">在首頁「高中生故事」卡片輪播展示</label>
              </div>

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
                  儲存故事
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
              <h3 className="text-base font-black text-[#222222]">確定要刪除這篇故事嗎？</h3>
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
