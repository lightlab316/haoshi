import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Calendar, MapPin, Users, Clock, HelpCircle, CheckCircle, Sparkles, Image as ImageIcon, X, CheckCircle2 } from 'lucide-react';
import { getStoredActivities, ExtendedActivity, getStoredRegistrations, saveStoredRegistrations, getStoredFeedbacks, saveStoredFeedbacks } from '../lib/dataStore';
import { Registration, FeedbackSubmission } from '../types';

export default function ActivityDetail() {
  const { id } = useParams();
  const [activity, setActivity] = useState<ExtendedActivity | undefined>(undefined);
  const [allActivities, setAllActivities] = useState<ExtendedActivity[]>([]);

  // Modal states
  const [showRegModal, setShowRegModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [regFormData, setRegFormData] = useState<Record<string, any>>({});
  const [feedbackFormData, setFeedbackFormData] = useState<Record<string, any>>({});
  const [regSuccess, setRegSuccess] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  useEffect(() => {
    const list = getStoredActivities();
    setAllActivities(list);
    const found = list.find(a => a.id === id) || list[0];
    setActivity(found);
  }, [id]);

  if (!activity) {
    return (
      <div className="min-h-screen bg-[#FAFDFD] flex items-center justify-center p-4">
        <div className="text-center py-20 text-gray-500 font-bold text-xl">找不到此活動資訊。</div>
      </div>
    );
  }

  const isRegisterable = activity.status === '開放報名' || activity.status === '即將額滿';
  
  // Find next activity for bottom navigation
  const currentIndex = allActivities.findIndex(a => a.id === activity.id);
  const nextActivity = allActivities[(currentIndex + 1) % allActivities.length];

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReg: Registration = {
      id: `reg-${Date.now()}`,
      activityId: activity.id,
      activityTitle: activity.title,
      name: regFormData['name'] || regFormData['真實姓名'] || '報名學員',
      schoolGrade: regFormData['schoolGrade'] || regFormData['學校與年級'] || '高中生',
      email: regFormData['email'] || regFormData['電子郵件 (Email)'] || 'student@example.com',
      phone: regFormData['phone'] || regFormData['聯絡電話 / 手機'] || '',
      status: '已錄取',
      attendance: '已出席',
      submitDate: new Date().toISOString().slice(0, 10),
      notificationSent: true,
      note: JSON.stringify(regFormData)
    };
    const list = getStoredRegistrations();
    saveStoredRegistrations([newReg, ...list]);
    setRegSuccess(true);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newFb: FeedbackSubmission = {
      id: `fb-${Date.now()}`,
      activityId: activity.id,
      activityTitle: activity.title,
      name: feedbackFormData['name'] || feedbackFormData['您的姓名 (選填)'] || '匿名學員',
      email: feedbackFormData['email'] || 'student@example.com',
      submitDate: new Date().toISOString().slice(0, 16).replace('T', ' '),
      data: feedbackFormData
    };
    const list = getStoredFeedbacks();
    saveStoredFeedbacks([newFb, ...list]);
    setFeedbackSuccess(true);
  };

  return (
    <div className="bg-[#FAFDFD] pb-24 min-h-screen text-[#222222]">
      
      {/* Editorial Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <Link 
          to="/activities" 
          className="inline-flex items-center text-xs font-extrabold text-[#FD7192] hover:underline uppercase tracking-wider bg-white px-4 py-2 rounded-full border border-[#222222] shadow-xs"
        >
          <ArrowLeft size={14} className="mr-1.5" /> 返回活動列表
        </Link>
      </div>

      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 bg-[#FD7192] text-white font-extrabold text-xs rounded-lg shadow-xs">
            {activity.status}
          </span>
          <span className="px-3 py-1 bg-white border border-[#222222] text-[#222222] font-bold text-xs rounded-lg">
            {activity.type}
          </span>
          <span className="text-xs font-extrabold text-[#222222] bg-[#64EEEF]/40 border border-[#64EEEF] px-3 py-1 rounded-lg">
            全額免費
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#222222] leading-tight mb-4 tracking-tight">
          {activity.title}
        </h1>
        <p className="text-base sm:text-lg text-gray-600 font-medium max-w-3xl leading-relaxed">
          {activity.purpose}
        </p>
      </div>

      {/* Main Cover Image */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="aspect-[16/9] md:aspect-[21/9] w-full bg-gray-100 overflow-hidden rounded-3xl border-2 border-[#222222] shadow-[6px_6px_0_#222222]">
          <img 
            src={activity.coverImage} 
            alt={activity.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column (Main details) */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* Key Benefits */}
          {activity.benefits && activity.benefits.length > 0 && (
            <section className="bg-white p-8 rounded-3xl border border-[#E7E7E7] shadow-sm">
              <h2 className="text-xl font-black text-[#222222] mb-6 flex items-center gap-2">
                <Sparkles size={20} className="text-[#FD7192]" /> 你將會在活動中收穫
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activity.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-[#64EEEF]/15 rounded-2xl border border-[#64EEEF]/40">
                    <CheckCircle size={18} className="text-[#FD7192] shrink-0 mt-0.5" />
                    <span className="text-sm font-bold text-[#222222] leading-snug">{benefit}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Speakers */}
          {activity.speakers && activity.speakers.length > 0 && (
            <section className="bg-white p-8 rounded-3xl border border-[#E7E7E7] shadow-sm">
              <h2 className="text-xl font-black text-[#222222] mb-6">講師 / 分享學長姐介紹</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {activity.speakers.map((spk, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-[#FAFDFD] rounded-2xl border border-[#E7E7E7]">
                    <img src={spk.avatar} alt={spk.name} className="w-16 h-16 rounded-full object-cover border-2 border-[#222222] shrink-0" />
                    <div>
                      <div className="font-black text-[#222222] text-base">{spk.name}</div>
                      <div className="text-xs font-bold text-[#FD7192] mb-1">{spk.role}</div>
                      <div className="text-xs text-gray-600 font-medium line-clamp-2">{spk.bio}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Schedule */}
          {activity.schedule && activity.schedule.length > 0 && (
            <section className="bg-white p-8 rounded-3xl border border-[#E7E7E7] shadow-sm">
              <h2 className="text-xl font-black text-[#222222] mb-6 flex items-center gap-2">
                <Clock size={20} className="text-[#FD7192]" /> 活動場次
              </h2>
              <div className="space-y-4">
                {activity.schedule.map((item, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 p-4 bg-[#FAFDFD] rounded-2xl border border-[#E7E7E7]">
                    <span className="text-[#222222] font-extrabold text-sm tracking-wider shrink-0 w-32 bg-[#FCCE02]/40 border border-[#FCCE02] px-3 py-1 rounded-lg text-center">{item.time}</span>
                    <span className="text-[#222222] font-bold text-sm">{item.description}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Gallery / Photos */}
          {activity.galleryImages && activity.galleryImages.length > 0 && (
            <section className="bg-white p-8 rounded-3xl border border-[#E7E7E7] shadow-sm">
              <h2 className="text-xl font-black text-[#222222] mb-6 flex items-center gap-2">
                <ImageIcon size={20} className="text-[#FD7192]" /> 活動現場與亮點畫面
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activity.galleryImages.map((imgUrl, i) => (
                  <img key={i} src={imgUrl} alt={`活動照片 ${i+1}`} className="w-full h-48 object-cover rounded-2xl shadow-xs border border-[#E7E7E7]" />
                ))}
              </div>
            </section>
          )}

          {/* FAQs */}
          {activity.faqs && activity.faqs.length > 0 && (
            <section className="bg-white p-8 rounded-3xl border border-[#E7E7E7] shadow-sm">
              <h2 className="text-xl font-black text-[#222222] mb-6 flex items-center gap-2">
                <HelpCircle size={20} className="text-[#FD7192]" /> 常見問題 FAQ
              </h2>
              <div className="space-y-4">
                {activity.faqs.map((faq, i) => (
                  <div key={i} className="p-4 bg-[#FAFDFD] rounded-2xl border border-[#E7E7E7] space-y-2">
                    <div className="text-sm font-black text-[#222222] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#FD7192] text-white text-xs flex items-center justify-center shrink-0">Q</span>
                      {faq.question}
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-gray-700 pl-7 leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

        {/* Right Sidebar (Registration Box) */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 bg-white border-2 border-[#222222] shadow-[6px_6px_0_#222222] p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-black text-[#222222] pb-4 border-b border-[#E7E7E7]">
              活動報名資訊
            </h3>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <Calendar className="text-[#FD7192] shrink-0 mt-0.5" size={18} />
                <div>
                  <div className="font-bold text-gray-500">日期與時間</div>
                  <div className="font-bold text-[#222222]">{activity.date}</div>
                  <div className="text-gray-600">{activity.time}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="text-[#FD7192] shrink-0 mt-0.5" size={18} />
                <div>
                  <div className="font-bold text-gray-500">地點 / 形式</div>
                  <div className="font-bold text-[#222222]">{activity.location}</div>
                  <div className="text-gray-600">{activity.format}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="text-[#FD7192] shrink-0 mt-0.5" size={18} />
                <div>
                  <div className="font-bold text-gray-500">對象與名額</div>
                  <div className="font-bold text-[#222222]">{activity.targetAudience}</div>
                  <div className="text-gray-600">名額上限 {activity.capacity} 人</div>
                </div>
              </div>

              <div className="p-3 bg-rose-50 text-[#FD7192] border border-[#FD7192]/30 rounded-xl text-xs font-extrabold">
                ⏳ 報名截止：{activity.deadline}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 space-y-3">
              {isRegisterable ? (
                activity.registrationMode === 'built_in' ? (
                  <button
                    onClick={() => { setShowRegModal(true); setRegSuccess(false); }}
                    className="w-full flex justify-center items-center py-4 text-base font-extrabold text-[#222222] bg-[#64EEEF] hover:bg-[#4edde0] border-2 border-[#222222] transition-colors rounded-2xl shadow-[3px_3px_0_#222222]"
                  >
                    ✨ 立即線上報名 (內建表單)
                  </button>
                ) : (
                  <a
                    href={activity.registrationFormUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex justify-center items-center py-4 text-base font-extrabold text-[#222222] bg-[#64EEEF] hover:bg-[#4edde0] border-2 border-[#222222] transition-colors rounded-2xl shadow-[3px_3px_0_#222222]"
                  >
                    立即線上報名 <ExternalLink size={16} className="ml-1" />
                  </a>
                )
              ) : (
                <div className="w-full text-center py-3 text-sm font-bold text-gray-500 bg-gray-100 border border-[#E7E7E7] rounded-2xl">
                  {activity.status}
                </div>
              )}

              {activity.feedbackMode === 'built_in' ? (
                <button
                  onClick={() => { setShowFeedbackModal(true); setFeedbackSuccess(false); }}
                  className="w-full flex justify-center items-center gap-2 py-3 text-xs font-extrabold text-[#222222] bg-[#FCCE02]/30 hover:bg-[#FCCE02]/50 transition-colors rounded-xl border border-[#222222]"
                >
                  ✨ 填寫活動回饋問卷 (內建表單)
                </button>
              ) : activity.feedbackFormUrl ? (
                <a
                  href={activity.feedbackFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex justify-center items-center gap-2 py-3 text-xs font-extrabold text-[#222222] bg-[#FCCE02]/20 hover:bg-[#FCCE02]/40 transition-colors rounded-xl border border-[#222222]"
                >
                  填寫活動回饋表單 <ExternalLink size={14} />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Built-in Registration Modal */}
      {showRegModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-8 relative border-2 border-[#222222] shadow-2xl space-y-6">
            <button
              onClick={() => setShowRegModal(false)}
              className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full border border-gray-300 transition-colors"
            >
              <X size={18} />
            </button>

            {regSuccess ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 bg-[#64EEEF]/30 text-[#222222] rounded-full border-2 border-[#222222] flex items-center justify-center mx-auto shadow-[3px_3px_0_#222222]">
                  <CheckCircle2 size={32} className="text-[#FD7192]" />
                </div>
                <h3 className="text-xl font-black text-[#222222]">報名成功！</h3>
                <p className="text-xs text-gray-600 font-medium max-w-xs mx-auto">
                  您的報名資料已成功提交至「{activity.title}」，後台已自動建立記錄並同步更新！
                </p>
                <button
                  onClick={() => setShowRegModal(false)}
                  className="px-6 py-2.5 bg-[#FD7192] text-white font-extrabold text-xs rounded-xl border border-[#222222] shadow-xs"
                >
                  關閉視窗
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FD7192] bg-rose-50 px-2 py-0.5 rounded border border-rose-200">線上報名表單</span>
                  <h3 className="text-xl font-black text-[#222222] mt-1">{activity.title}</h3>
                  <p className="text-xs text-gray-500 font-medium mt-1">請填寫以下報名資訊，送出後即完成報名流程：</p>
                </div>

                <div className="space-y-3 pt-2">
                  {(activity.registrationFormFields || [
                    { id: 'name', label: '真實姓名', type: 'text', required: true },
                    { id: 'schoolGrade', label: '學校與年級 (e.g. 彰化高中 高二)', type: 'text', required: true },
                    { id: 'phone', label: '聯絡電話 / 手機', type: 'text', required: true },
                    { id: 'email', label: '電子郵件 (Email)', type: 'text', required: true }
                  ]).map((field, idx) => (
                    <div key={idx} className="space-y-1">
                      <label className="block text-xs font-bold text-gray-700">
                        {field.label} {field.required && <span className="text-[#FD7192]">*</span>}
                      </label>
                      {field.type === 'select' ? (
                        <select
                          required={field.required}
                          value={regFormData[field.id] || ''}
                          onChange={(e) => setRegFormData({ ...regFormData, [field.id]: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                        >
                          <option value="">請選擇...</option>
                          {field.options?.map((opt, i) => (
                            <option key={i} value={opt}>{opt}</option>
                          ))}
                        </select>
                      ) : field.type === 'textarea' ? (
                        <textarea
                          required={field.required}
                          rows={3}
                          value={regFormData[field.id] || ''}
                          onChange={(e) => setRegFormData({ ...regFormData, [field.id]: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                          placeholder="請輸入..."
                        />
                      ) : (
                        <input
                          type={field.id === 'email' ? 'email' : 'text'}
                          required={field.required}
                          value={regFormData[field.id] || ''}
                          onChange={(e) => setRegFormData({ ...regFormData, [field.id]: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                          placeholder="請輸入..."
                        />
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowRegModal(false)}
                    className="px-4 py-2.5 bg-gray-100 text-gray-700 font-bold text-xs rounded-xl"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#64EEEF] hover:bg-[#4edde0] text-[#222222] font-black text-xs rounded-xl border-2 border-[#222222] shadow-[3px_3px_0_#222222]"
                  >
                    確認提交報名
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Built-in Feedback Modal */}
      {showFeedbackModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-8 relative border-2 border-[#222222] shadow-2xl space-y-6">
            <button
              onClick={() => setShowFeedbackModal(false)}
              className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full border border-gray-300 transition-colors"
            >
              <X size={18} />
            </button>

            {feedbackSuccess ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 bg-[#FCCE02]/30 text-[#222222] rounded-full border-2 border-[#222222] flex items-center justify-center mx-auto shadow-[3px_3px_0_#222222]">
                  <CheckCircle2 size={32} className="text-[#FD7192]" />
                </div>
                <h3 className="text-xl font-black text-[#222222]">感謝您的寶貴回饋！</h3>
                <p className="text-xs text-gray-600 font-medium max-w-xs mx-auto">
                  您的回饋問卷已成功送出並同步至活動後台管理系統，好試發聲團隊感謝您的參與！
                </p>
                <button
                  onClick={() => setShowFeedbackModal(false)}
                  className="px-6 py-2.5 bg-[#FD7192] text-white font-extrabold text-xs rounded-xl border border-[#222222] shadow-xs"
                >
                  關閉視窗
                </button>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#222222] bg-[#FCCE02]/40 px-2 py-0.5 rounded border border-[#FCCE02]">活動回饋問卷</span>
                  <h3 className="text-xl font-black text-[#222222] mt-1">{activity.title}</h3>
                  <p className="text-xs text-gray-500 font-medium mt-1">請填寫以下回饋問卷，幫助我們未來提供更優質的高中生工作坊：</p>
                </div>

                <div className="space-y-3 pt-2">
                  {(activity.feedbackFormFields || [
                    { id: 'name', label: '您的姓名 (選填)', type: 'text', required: false },
                    { id: 'satisfaction', label: '整體活動滿意度', type: 'select', options: ['非常滿意 (5分)', '滿意 (4分)', '普通 (3分)', '需改善 (2分)'], required: true },
                    { id: 'biggestTakeaway', label: '本次活動最大的收穫與心得', type: 'textarea', required: true },
                    { id: 'suggestion', label: '對未來活動的建議或想聽的主題', type: 'textarea', required: false }
                  ]).map((field, idx) => (
                    <div key={idx} className="space-y-1">
                      <label className="block text-xs font-bold text-gray-700">
                        {field.label} {field.required && <span className="text-[#FD7192]">*</span>}
                      </label>
                      {field.type === 'select' ? (
                        <select
                          required={field.required}
                          value={feedbackFormData[field.id] || ''}
                          onChange={(e) => setFeedbackFormData({ ...feedbackFormData, [field.id]: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                        >
                          <option value="">請選擇...</option>
                          {field.options?.map((opt, i) => (
                            <option key={i} value={opt}>{opt}</option>
                          ))}
                        </select>
                      ) : field.type === 'textarea' ? (
                        <textarea
                          required={field.required}
                          rows={3}
                          value={feedbackFormData[field.id] || ''}
                          onChange={(e) => setFeedbackFormData({ ...feedbackFormData, [field.id]: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                          placeholder="請輸入..."
                        />
                      ) : (
                        <input
                          type={field.id === 'email' ? 'email' : 'text'}
                          required={field.required}
                          value={feedbackFormData[field.id] || ''}
                          onChange={(e) => setFeedbackFormData({ ...feedbackFormData, [field.id]: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
                          placeholder="請輸入..."
                        />
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowFeedbackModal(false)}
                    className="px-4 py-2.5 bg-gray-100 text-gray-700 font-bold text-xs rounded-xl"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#FCCE02] hover:bg-[#e6bb02] text-[#222222] font-black text-xs rounded-xl border-2 border-[#222222] shadow-[3px_3px_0_#222222]"
                  >
                    確認送出回饋
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Next Activity Section */}
      {nextActivity && nextActivity.id !== activity.id && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-[#E7E7E7]">
          <div className="bg-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-2 border-[#222222] shadow-[4px_4px_0_#222222]">
            <div>
              <span className="text-xs font-extrabold text-[#FD7192] uppercase tracking-widest block mb-1">Explore Next</span>
              <h3 className="text-2xl font-black text-[#222222] mb-2">看下一個活動：{nextActivity.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600 font-medium">{nextActivity.purpose}</p>
            </div>
            <Link 
              to={`/activities/${nextActivity.id}`}
              className="px-6 py-3 bg-[#FD7192] hover:bg-[#e05677] text-white font-extrabold text-sm rounded-xl shrink-0 transition-colors border border-[#222222] shadow-xs"
            >
              前往看活動細節
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
