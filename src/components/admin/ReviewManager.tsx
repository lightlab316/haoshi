import React, { useState } from 'react';
import { Plus, Edit3, Trash2, MessageSquare, Image, Calendar, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { Review } from '../../types';
import { getStoredReviews, saveStoredReviews } from '../../lib/dataStore';
import ImageUploadField from '../common/ImageUploadField';

interface ReviewManagerProps {
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
}

export default function ReviewManager({ reviews, setReviews }: ReviewManagerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<Partial<Review> | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleOpenModal = (rev?: Review) => {
    if (rev) {
      setEditingReview({ ...rev });
    } else {
      setEditingReview({
        id: `rev-${Date.now()}`,
        activityId: 'airdrop-2026',
        activityTitle: '2026 彰化跨校簡報與AI實戰工作坊',
        date: '2026-07-20',
        location: '彰化青年交流中心',
        images: ['https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'],
        content: '活動圓滿完成！來自 12 所高中共 35 位學生熱情參與，共同產出 8 組原創簡報專案。',
        feedbacks: [
          { studentName: '王小明 (彰化高中)', comment: '收穫超多，第一次學會用 Canva 與 AI 架構簡報！' }
        ],
        results: ['產出 8 組簡報專案', '滿意度達到 98.5%'],
        isHomepageRecommended: true
      });
    }
    setModalOpen(true);
  };

  const confirmDelete = () => {
    if (!deleteTargetId) return;
    const updated = reviews.filter(r => r.id !== deleteTargetId);
    setReviews(updated);
    saveStoredReviews(updated);
    setDeleteTargetId(null);
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReview || !editingReview.activityTitle) return;

    let updated: Review[];
    const exists = reviews.some(r => r.id === editingReview.id);
    if (exists) {
      updated = reviews.map(r => r.id === editingReview.id ? (editingReview as Review) : r);
    } else {
      updated = [editingReview as Review, ...reviews];
    }

    setReviews(updated);
    saveStoredReviews(updated);
    setModalOpen(false);
    setEditingReview(null);
    setSuccessToast('✅ 活動回顧儲存成功！');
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
          <h2 className="text-base font-black text-[#222222]">活動回顧與現場紀錄 (Retrospectives)</h2>
          <p className="text-xs text-gray-500 font-medium">彙整活動紀錄照片、影音、學員反饋問卷與專案成果</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold text-white bg-[#FD7192] hover:bg-[#e05677] border border-[#222222] rounded-xl shadow-xs transition-all"
        >
          <Plus size={16} /> 新增活動回顧 (New Review)
        </button>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((rev) => (
          <div key={rev.id} className="bg-white rounded-2xl border border-[#E7E7E7] hover:border-[#222222] shadow-xs hover:shadow-md transition-all flex flex-col p-5">
            <div className="aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-gray-100 border border-[#E7E7E7]">
              <img src={rev.images[0]} alt={rev.activityTitle} className="w-full h-full object-cover" />
            </div>

            <div className="text-xs font-extrabold text-[#FD7192] mb-1">
              {rev.date} • {rev.location}
            </div>

            <h3 className="text-base font-black text-[#222222] mb-2 leading-snug line-clamp-1">
              {rev.activityTitle}
            </h3>

            <p className="text-xs text-gray-500 font-medium line-clamp-2 leading-relaxed mb-4">
              {rev.content}
            </p>

            <div className="mt-auto pt-4 border-t border-[#E7E7E7] flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500">{(rev.feedbacks || []).length} 則問卷反饋</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenModal(rev)}
                  className="px-3 py-1.5 bg-[#FCCE02] hover:bg-[#eac000] text-[#222222] text-xs font-extrabold rounded-xl border border-[#222222]"
                >
                  編輯回顧
                </button>
                <button
                  onClick={() => setDeleteTargetId(rev.id)}
                  title="刪除回顧"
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
      {modalOpen && editingReview && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative border-2 border-[#222222] shadow-2xl space-y-4">
            <h2 className="text-lg font-black text-[#222222]">
              {reviews.some(r => r.id === editingReview.id) ? '編輯活動回顧' : '發布全新活動回顧'}
            </h2>

            <form onSubmit={handleSaveModal} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">活動名稱 *</label>
                <input
                  type="text"
                  required
                  value={editingReview.activityTitle || ''}
                  onChange={(e) => setEditingReview({ ...editingReview, activityTitle: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">舉辦日期</label>
                  <input
                    type="text"
                    value={editingReview.date || ''}
                    onChange={(e) => setEditingReview({ ...editingReview, date: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">地點</label>
                  <input
                    type="text"
                    value={editingReview.location || ''}
                    onChange={(e) => setEditingReview({ ...editingReview, location: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">活動成果與紀錄說明</label>
                <textarea
                  rows={4}
                  value={editingReview.content || ''}
                  onChange={(e) => setEditingReview({ ...editingReview, content: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                />
              </div>

              <div>
                <ImageUploadField
                  label="活動回顧相片檔案上傳 (封面圖片)"
                  value={(editingReview.images || [])[0] || ''}
                  onChange={(imgUrl) => setEditingReview({ ...editingReview, images: [imgUrl] })}
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="revHpRec"
                  checked={editingReview.isHomepageRecommended !== false}
                  onChange={(e) => setEditingReview({ ...editingReview, isHomepageRecommended: e.target.checked })}
                />
                <label htmlFor="revHpRec" className="text-xs font-extrabold text-[#222222]">在首頁展示此活動回顧卡片</label>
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
                  儲存回顧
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
              <h3 className="text-base font-black text-[#222222]">確定要刪除這篇活動回顧嗎？</h3>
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
