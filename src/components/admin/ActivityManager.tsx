import React, { useState } from 'react';
import { 
  Plus, Edit3, Trash2, Copy, ExternalLink, Calendar, 
  MapPin, Clock, Users, Link as LinkIcon, Sparkles, CheckCircle2, FileSpreadsheet, FormInput 
} from 'lucide-react';
import { ExtendedActivity, getStoredActivities, saveStoredActivities } from '../../lib/dataStore';
import { FormField } from '../../types';
import ImageUploadField from '../common/ImageUploadField';

interface ActivityManagerProps {
  activities: ExtendedActivity[];
  setActivities: React.Dispatch<React.SetStateAction<ExtendedActivity[]>>;
  onOpenRegistrations: (activityId: string) => void;
}

export default function ActivityManager({
  activities,
  setActivities,
  onOpenRegistrations
}: ActivityManagerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<Partial<ExtendedActivity> | null>(null);
  const [activeTabInModal, setActiveTabInModal] = useState<'base' | 'registration' | 'feedback' | 'schedule' | 'speakers'>('base');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [aiRegPrompt, setAiRegPrompt] = useState('姓名、電話、勾選報名場次、其他建議或問題');
  const [aiFeedbackPrompt, setAiFeedbackPrompt] = useState('對活動內容的評分、學習收穫、對主辦單位的建議');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleOpenModal = (act?: ExtendedActivity) => {
    if (act) {
      setEditingActivity({ ...act });
    } else {
      setEditingActivity({
        id: `activity-${Date.now()}`,
        title: '',
        status: '開放報名',
        type: '實體工作坊',
        date: '',
        time: '',
        location: '',
        format: '免費參加',
        purpose: '',
        coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
        targetAudience: '全台高中生 / 彰化地區青年',
        organizer: '好試發聲團隊',
        isHomepageRecommended: true,
        registrationFormUrl: '',
        registrationSheetUrl: '',
        feedbackFormUrl: '',
        feedbackSheetUrl: '',
        schedule: [
          { time: '13:30 - 14:00', title: '報名進場與破冰遊戲' },
          { time: '14:00 - 15:30', title: '主題實戰分享與分組討論' }
        ],
        speakers: [
          { name: '講者姓名', title: '團隊核心成員 / 學長姐', bio: '具備豐富簡報與高中生陪伴經驗' }
        ]
      });
    }
    setActiveTabInModal('base');
    setModalOpen(true);
  };

  const handleDuplicate = (act: ExtendedActivity) => {
    const duplicated: ExtendedActivity = {
      ...act,
      id: `activity-${Date.now()}`,
      title: `${act.title} (複製)`,
      status: '開放報名'
    };
    const updated = [duplicated, ...activities];
    setActivities(updated);
    saveStoredActivities(updated);
  };

  const confirmDelete = () => {
    if (!deleteTargetId) return;
    const updated = activities.filter(a => a.id !== deleteTargetId);
    setActivities(updated);
    saveStoredActivities(updated);
    setDeleteTargetId(null);
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingActivity || !editingActivity.title) return;

    let updated: ExtendedActivity[];
    const exists = activities.some(a => a.id === editingActivity.id);
    if (exists) {
      updated = activities.map(a => a.id === editingActivity.id ? (editingActivity as ExtendedActivity) : a);
    } else {
      updated = [editingActivity as ExtendedActivity, ...activities];
    }

    setActivities(updated);
    saveStoredActivities(updated);
    setModalOpen(false);
    setEditingActivity(null);
    setSuccessToast('✅ 活動儲存成功！變更已即時更新。');
    setTimeout(() => setSuccessToast(null), 4000);
  };

  return (
    <div className="space-y-6">
      {successToast && (
        <div className="p-4 bg-emerald-50 border-2 border-emerald-500 rounded-2xl text-emerald-800 text-xs font-bold flex items-center justify-between shadow-xs animate-bounce">
          <span className="flex items-center gap-2"><CheckCircle2 size={18} /> {successToast}</span>
          <button onClick={() => setSuccessToast(null)} className="text-emerald-700 hover:text-emerald-900 font-black">×</button>
        </div>
      )}
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-white rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222]">
        <div>
          <h2 className="text-base font-black text-[#222222]">活動發布與 4 大連結管理</h2>
          <p className="text-xs text-gray-500 font-medium">發布工作坊、設定 Google 表單與 Sheet、一鍵複製活動</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold text-white bg-[#FD7192] hover:bg-[#e05677] border border-[#222222] rounded-xl shadow-xs transition-all"
        >
          <Plus size={16} /> 新增活動 (Create Activity)
        </button>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activities.map((act) => (
          <div key={act.id} className="bg-white rounded-2xl border border-[#E7E7E7] hover:border-[#222222] shadow-xs hover:shadow-md transition-all flex flex-col overflow-hidden">
            <div className="relative aspect-[16/9] overflow-hidden bg-gray-100 border-b border-[#E7E7E7]">
              <img src={act.coverImage} alt={act.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="px-2.5 py-1 bg-[#FD7192] text-white text-[10px] font-extrabold rounded-md shadow-xs">
                  {act.status}
                </span>
                <span className="px-2.5 py-1 bg-white/95 text-[#222222] border border-[#222222] text-[10px] font-bold rounded-md shadow-xs">
                  {act.type}
                </span>
              </div>
            </div>

            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FD7192] mb-1.5">
                <Calendar size={13} /> {act.date} • {act.time || '未定時間'}
              </div>

              <h3 className="text-base font-black text-[#222222] mb-2 leading-snug line-clamp-1">
                {act.title}
              </h3>

              <p className="text-xs text-gray-500 font-medium line-clamp-2 leading-relaxed mb-4">
                {act.purpose}
              </p>

              {/* Quick links check */}
              <div className="p-2.5 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] text-[11px] font-medium space-y-1 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Google 表單:</span>
                  <span className={act.registrationFormUrl ? 'text-emerald-600 font-bold' : 'text-rose-400 font-bold'}>
                    {act.registrationFormUrl ? '✓ 已設定' : '✗ 未設定'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Google Sheet:</span>
                  <span className={act.registrationSheetUrl ? 'text-emerald-600 font-bold' : 'text-rose-400 font-bold'}>
                    {act.registrationSheetUrl ? '✓ 已連結' : '✗ 未連結'}
                  </span>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="mt-auto pt-4 border-t border-[#E7E7E7] flex items-center justify-between gap-2">
                <button
                  onClick={() => onOpenRegistrations(act.id)}
                  className="px-3 py-1.5 bg-[#64EEEF] hover:bg-[#4edde0] text-[#222222] text-xs font-extrabold rounded-xl border border-[#222222]"
                >
                  報名名單
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleDuplicate(act)}
                    title="複製此活動"
                    className="p-1.5 text-gray-600 hover:text-[#222222] hover:bg-gray-100 rounded-lg border border-gray-200"
                  >
                    <Copy size={14} />
                  </button>
                  <button
                    onClick={() => handleOpenModal(act)}
                    title="編輯活動"
                    className="p-1.5 text-gray-600 hover:text-[#FD7192] hover:bg-rose-50 rounded-lg border border-gray-200"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() => setDeleteTargetId(act.id)}
                    title="刪除活動"
                    className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg border border-gray-200"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CRUD MODAL */}
      {modalOpen && editingActivity && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 relative border-2 border-[#222222] shadow-2xl">
            <h2 className="text-lg font-black text-[#222222] mb-4">
              {activities.some(a => a.id === editingActivity.id) ? '編輯活動' : '發布全新活動'}
            </h2>

            {/* Modal Tabs */}
            <div className="flex flex-wrap border-b border-[#E7E7E7] mb-6 gap-4">
              <button
                type="button"
                onClick={() => setActiveTabInModal('base')}
                className={`pb-2 text-xs font-extrabold border-b-2 ${activeTabInModal === 'base' ? 'border-[#FD7192] text-[#FD7192]' : 'border-transparent text-gray-400'}`}
              >
                基本資訊
              </button>
              <button
                type="button"
                onClick={() => setActiveTabInModal('registration')}
                className={`pb-2 text-xs font-extrabold border-b-2 ${activeTabInModal === 'registration' ? 'border-[#FD7192] text-[#FD7192]' : 'border-transparent text-gray-400'}`}
              >
                外嵌報名表
              </button>
              <button
                type="button"
                onClick={() => setActiveTabInModal('feedback')}
                className={`pb-2 text-xs font-extrabold border-b-2 ${activeTabInModal === 'feedback' ? 'border-[#FD7192] text-[#FD7192]' : 'border-transparent text-gray-400'}`}
              >
                外嵌回饋表單
              </button>
              <button
                type="button"
                onClick={() => setActiveTabInModal('schedule')}
                className={`pb-2 text-xs font-extrabold border-b-2 ${activeTabInModal === 'schedule' ? 'border-[#FD7192] text-[#FD7192]' : 'border-transparent text-gray-400'}`}
              >
                活動流程規劃
              </button>
              <button
                type="button"
                onClick={() => setActiveTabInModal('speakers')}
                className={`pb-2 text-xs font-extrabold border-b-2 ${activeTabInModal === 'speakers' ? 'border-[#FD7192] text-[#FD7192]' : 'border-transparent text-gray-400'}`}
              >
                講師資訊
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-4">
              {activeTabInModal === 'base' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">活動名稱 *</label>
                    <input
                      type="text"
                      required
                      value={editingActivity.title || ''}
                      onChange={(e) => setEditingActivity({ ...editingActivity, title: e.target.value })}
                      className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#FD7192]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">報名狀態</label>
                      <select
                        value={editingActivity.status || '開放報名'}
                        onChange={(e) => setEditingActivity({ ...editingActivity, status: e.target.value as any })}
                        className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                      >
                        <option value="開放報名">開放報名</option>
                        <option value="即將額滿">即將額滿</option>
                        <option value="報名截止">報名截止</option>
                        <option value="活動結束">活動結束</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-[#222222] mb-1">活動類型</label>
                      <input
                        type="text"
                        value={editingActivity.type || '實體工作坊'}
                        onChange={(e) => setEditingActivity({ ...editingActivity, type: e.target.value })}
                        className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">日期 (Date)</label>
                      <input
                        type="text"
                        placeholder="2026-08-15"
                        value={editingActivity.date || ''}
                        onChange={(e) => setEditingActivity({ ...editingActivity, date: e.target.value })}
                        className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">時間 (Time)</label>
                      <input
                        type="text"
                        placeholder="13:30 - 16:30"
                        value={editingActivity.time || ''}
                        onChange={(e) => setEditingActivity({ ...editingActivity, time: e.target.value })}
                        className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">地點 / 線上連結</label>
                    <input
                      type="text"
                      value={editingActivity.location || ''}
                      onChange={(e) => setEditingActivity({ ...editingActivity, location: e.target.value })}
                      className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">活動目的與亮點</label>
                    <textarea
                      rows={3}
                      value={editingActivity.purpose || ''}
                      onChange={(e) => setEditingActivity({ ...editingActivity, purpose: e.target.value })}
                      className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                    />
                  </div>

                  <div>
                    <ImageUploadField
                      label="活動封面圖片上傳"
                      value={editingActivity.coverImage || ''}
                      onChange={(coverImage) => setEditingActivity({ ...editingActivity, coverImage })}
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="hpRec"
                      checked={editingActivity.isHomepageRecommended !== false}
                      onChange={(e) => setEditingActivity({ ...editingActivity, isHomepageRecommended: e.target.checked })}
                    />
                    <label htmlFor="hpRec" className="text-xs font-extrabold text-[#222222]">在首頁展示此活動</label>
                  </div>
                </div>
              )}

              {activeTabInModal === 'registration' && (
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl space-y-3">
                    <label className="block text-xs font-black text-[#222222]">報名表單建置模式</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setEditingActivity({ ...editingActivity, registrationMode: 'google' })}
                        className={`py-3 px-4 rounded-xl text-xs font-black border transition-all ${
                          (editingActivity.registrationMode || 'google') === 'google'
                            ? 'bg-[#FD7192] text-white border-[#222222] shadow-xs'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                        }`}
                      >
                        🌐 使用 Google 外部表單外嵌
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingActivity({ ...editingActivity, registrationMode: 'built_in' })}
                        className={`py-3 px-4 rounded-xl text-xs font-black border transition-all ${
                          editingActivity.registrationMode === 'built_in'
                            ? 'bg-[#64EEEF] text-[#222222] border-[#222222] shadow-xs'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                        }`}
                      >
                        ✨ 系統自動產出報名表（內建）
                      </button>
                    </div>
                  </div>

                  {(editingActivity.registrationMode || 'google') === 'google' ? (
                    <div className="space-y-4 pt-2">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">1. Google 報名表單連結 (Registration Form URL)</label>
                        <input
                          type="text"
                          placeholder="https://forms.google.com/..."
                          value={editingActivity.registrationFormUrl || ''}
                          onChange={(e) => setEditingActivity({ ...editingActivity, registrationFormUrl: e.target.value })}
                          className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">2. Google Sheet 試算表連結 (Sheet URL)</label>
                        <input
                          type="text"
                          placeholder="https://docs.google.com/spreadsheets/d/..."
                          value={editingActivity.registrationSheetUrl || ''}
                          onChange={(e) => setEditingActivity({ ...editingActivity, registrationSheetUrl: e.target.value })}
                          className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 pt-2">
                      <div className="p-4 bg-[#64EEEF]/15 border border-[#64EEEF] rounded-2xl space-y-3">
                        <div className="text-xs font-black text-[#222222] flex items-center gap-1.5">
                          <Sparkles size={16} className="text-[#FD7192]" /> AI 自動生成報名表欄位
                        </div>
                        <p className="text-xs text-gray-600 font-medium">輸入您希望表單收集的欄位需求，AI 將為您一鍵產出完整報名表：</p>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={aiRegPrompt}
                            onChange={(e) => setAiRegPrompt(e.target.value)}
                            placeholder="例如：姓名、電話、勾選報名場次、其他建議或問題"
                            className="flex-1 px-3.5 py-2 bg-white border border-[#222222] rounded-xl text-xs font-medium"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const fields: FormField[] = [
                                { id: 'name', label: '真實姓名', type: 'text', required: true },
                                { id: 'schoolGrade', label: '學校與年級 (e.g. 彰化高中 高二)', type: 'text', required: true },
                                { id: 'phone', label: '聯絡電話 / 手機', type: 'text', required: true },
                                { id: 'email', label: '電子郵件 (Email)', type: 'text', required: true },
                              ];
                              if (aiRegPrompt.includes('場次') || aiRegPrompt.includes('勾選')) {
                                fields.push({
                                  id: 'session',
                                  label: '勾選報名場次 / 時段',
                                  type: 'select',
                                  options: ['上午場 (09:30 - 12:00)', '下午場 (14:00 - 17:00)', '全天場 (09:30 - 17:00)'],
                                  required: true
                                });
                              }
                              if (aiRegPrompt.includes('建議') || aiRegPrompt.includes('問題') || aiRegPrompt.includes('其他')) {
                                fields.push({
                                  id: 'notes',
                                  label: '其他建議或想問講者的問題',
                                  type: 'textarea',
                                  required: false
                                });
                              }
                              setEditingActivity({ ...editingActivity, registrationFormFields: fields });
                            }}
                            className="px-4 py-2 bg-[#FD7192] hover:bg-[#e05b7a] text-white font-extrabold text-xs rounded-xl border border-[#222222] shadow-xs shrink-0"
                          >
                            ✨ AI 自動生成
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-xs font-black text-[#222222]">目前內建表單欄位預覽：</div>
                        {(editingActivity.registrationFormFields || [
                          { id: 'name', label: '真實姓名', type: 'text', required: true },
                          { id: 'schoolGrade', label: '學校與年級', type: 'text', required: true },
                          { id: 'phone', label: '聯絡電話', type: 'text', required: true },
                          { id: 'email', label: '電子郵件', type: 'text', required: true }
                        ]).map((field, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs">
                            <div>
                              <span className="font-bold text-[#222222]">{field.label}</span>
                              <span className="ml-2 px-2 py-0.5 bg-gray-200 text-gray-700 text-[10px] rounded font-semibold">
                                {field.type} {field.required ? '*' : ''}
                              </span>
                            </div>
                            <span className="text-gray-400 text-[11px]">ID: {field.id}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTabInModal === 'feedback' && (
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl space-y-3">
                    <label className="block text-xs font-black text-[#222222]">回饋問卷建置模式</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setEditingActivity({ ...editingActivity, feedbackMode: 'google' })}
                        className={`py-3 px-4 rounded-xl text-xs font-black border transition-all ${
                          (editingActivity.feedbackMode || 'google') === 'google'
                            ? 'bg-[#FD7192] text-white border-[#222222] shadow-xs'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                        }`}
                      >
                        🌐 使用 Google 外部回饋表單外嵌
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingActivity({ ...editingActivity, feedbackMode: 'built_in' })}
                        className={`py-3 px-4 rounded-xl text-xs font-black border transition-all ${
                          editingActivity.feedbackMode === 'built_in'
                            ? 'bg-[#64EEEF] text-[#222222] border-[#222222] shadow-xs'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                        }`}
                      >
                        ✨ 系統自動產出回饋表（內建）
                      </button>
                    </div>
                  </div>

                  {(editingActivity.feedbackMode || 'google') === 'google' ? (
                    <div className="space-y-4 pt-2">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">1. 回饋問卷連結 (Feedback Form URL)</label>
                        <input
                          type="text"
                          placeholder="https://forms.google.com/..."
                          value={editingActivity.feedbackFormUrl || ''}
                          onChange={(e) => setEditingActivity({ ...editingActivity, feedbackFormUrl: e.target.value })}
                          className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">2. Google Sheet 試算表連結 (Sheet URL)</label>
                        <input
                          type="text"
                          placeholder="https://docs.google.com/spreadsheets/d/..."
                          value={editingActivity.feedbackSheetUrl || ''}
                          onChange={(e) => setEditingActivity({ ...editingActivity, feedbackSheetUrl: e.target.value })}
                          className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 pt-2">
                      <div className="p-4 bg-[#64EEEF]/15 border border-[#64EEEF] rounded-2xl space-y-3">
                        <div className="text-xs font-black text-[#222222] flex items-center gap-1.5">
                          <Sparkles size={16} className="text-[#FD7192]" /> AI 自動生成回饋表欄位
                        </div>
                        <p className="text-xs text-gray-600 font-medium">輸入您希望收集的回饋需求，AI 將為您自動建立回饋問卷：</p>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={aiFeedbackPrompt}
                            onChange={(e) => setAiFeedbackPrompt(e.target.value)}
                            placeholder="例如：對活動內容的評分、學習收穫、對主辦單位的建議"
                            className="flex-1 px-3.5 py-2 bg-white border border-[#222222] rounded-xl text-xs font-medium"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const fields: FormField[] = [
                                { id: 'name', label: '您的姓名 (選填)', type: 'text', required: false },
                                { id: 'satisfaction', label: '整體活動滿意度', type: 'select', options: ['非常滿意 (5分)', '滿意 (4分)', '普通 (3分)', '需改善 (2分)'], required: true },
                                { id: 'biggestTakeaway', label: '本次活動最大的收穫與心得', type: 'textarea', required: true },
                                { id: 'suggestion', label: '對未來活動的建議或想聽的主題', type: 'textarea', required: false }
                              ];
                              setEditingActivity({ ...editingActivity, feedbackFormFields: fields });
                            }}
                            className="px-4 py-2 bg-[#FD7192] hover:bg-[#e05b7a] text-white font-extrabold text-xs rounded-xl border border-[#222222] shadow-xs shrink-0"
                          >
                            ✨ AI 自動生成
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-xs font-black text-[#222222]">目前內建回饋表欄位預覽：</div>
                        {(editingActivity.feedbackFormFields || [
                          { id: 'satisfaction', label: '整體活動滿意度', type: 'select', required: true },
                          { id: 'biggestTakeaway', label: '活動收穫與心得', type: 'textarea', required: true }
                        ]).map((field, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs">
                            <div>
                              <span className="font-bold text-[#222222]">{field.label}</span>
                              <span className="ml-2 px-2 py-0.5 bg-gray-200 text-gray-700 text-[10px] rounded font-semibold">
                                {field.type} {field.required ? '*' : ''}
                              </span>
                            </div>
                            <span className="text-gray-400 text-[11px]">ID: {field.id}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTabInModal === 'schedule' && (
                <div className="space-y-3">
                  <p className="text-xs text-gray-500 font-medium">自訂活動當日流程，將自動展示於前台活動單頁：</p>
                  {(editingActivity.schedule || []).map((sch, i) => (
                    <div key={i} className="flex gap-2 items-center">
                      <input
                        type="text"
                        placeholder="時間 (e.g. 13:30 - 14:00)"
                        value={sch.time}
                        onChange={(e) => {
                          const newSch = [...(editingActivity.schedule || [])];
                          newSch[i].time = e.target.value;
                          setEditingActivity({ ...editingActivity, schedule: newSch });
                        }}
                        className="w-1/3 px-3 py-1.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs"
                      />
                      <input
                        type="text"
                        placeholder="流程說明"
                        value={sch.title}
                        onChange={(e) => {
                          const newSch = [...(editingActivity.schedule || [])];
                          newSch[i].title = e.target.value;
                          setEditingActivity({ ...editingActivity, schedule: newSch });
                        }}
                        className="w-2/3 px-3 py-1.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const newSch = [...(editingActivity.schedule || []), { time: '', title: '' }];
                      setEditingActivity({ ...editingActivity, schedule: newSch });
                    }}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-[#222222] text-xs font-extrabold rounded-xl border border-gray-300"
                  >
                    ＋ 新增一列流程
                  </button>
                </div>
              )}

              {activeTabInModal === 'speakers' && (
                <div className="space-y-3">
                  <p className="text-xs text-gray-500 font-medium">自訂活動講者/主持人資訊：</p>
                  {(editingActivity.speakers || []).map((spk, i) => (
                    <div key={i} className="p-3 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="講者姓名"
                          value={spk.name}
                          onChange={(e) => {
                            const newSpk = [...(editingActivity.speakers || [])];
                            newSpk[i].name = e.target.value;
                            setEditingActivity({ ...editingActivity, speakers: newSpk });
                          }}
                          className="px-3 py-1.5 bg-white border border-[#E7E7E7] rounded-xl text-xs"
                        />
                        <input
                          type="text"
                          placeholder="頭銜 / 單位"
                          value={spk.title}
                          onChange={(e) => {
                            const newSpk = [...(editingActivity.speakers || [])];
                            newSpk[i].title = e.target.value;
                            setEditingActivity({ ...editingActivity, speakers: newSpk });
                          }}
                          className="px-3 py-1.5 bg-white border border-[#E7E7E7] rounded-xl text-xs"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="簡介"
                        value={spk.bio}
                        onChange={(e) => {
                          const newSpk = [...(editingActivity.speakers || [])];
                          newSpk[i].bio = e.target.value;
                          setEditingActivity({ ...editingActivity, speakers: newSpk });
                        }}
                        className="w-full px-3 py-1.5 bg-white border border-[#E7E7E7] rounded-xl text-xs"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const newSpk = [...(editingActivity.speakers || []), { name: '', title: '', bio: '' }];
                      setEditingActivity({ ...editingActivity, speakers: newSpk });
                    }}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-[#222222] text-xs font-extrabold rounded-xl border border-gray-300"
                  >
                    ＋ 新增講者
                  </button>
                </div>
              )}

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
                  儲存活動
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
              <h3 className="text-base font-black text-[#222222]">確定要刪除這場活動嗎？</h3>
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
