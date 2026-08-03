import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getStoredActivities, ExtendedActivity } from '../lib/dataStore';

export default function ActivityForm() {
  const { id } = useParams();
  const [activity, setActivity] = useState<ExtendedActivity | undefined>(undefined);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const allActivities = getStoredActivities();
    const found = allActivities.find(a => a.id === id) || allActivities[0];
    setActivity(found);
  }, [id]);

  const [formData, setFormData] = useState({
    name: '',
    school: '',
    grade: '',
    phone: '',
    email: '',
    lineId: '',
    source: '',
    motivation: '',
    expectation: '',
    diet: '',
    agreePrivacy: false,
    agreePhoto: false
  });

  if (!activity) return <div className="py-32 text-center font-bold">找不到活動</div>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setIsSubmitted(true), 800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const embedFormUrl = activity.registrationFormUrl || activity.embedFormUrl;

  return (
    <div className="py-12 bg-bg-primary min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to={`/activities/${activity.id}`} className="inline-flex items-center text-sm font-bold text-text-muted hover:text-brand-cyan transition-colors mb-8 uppercase tracking-widest">
          <ArrowLeft size={16} className="mr-2" /> 返回活動頁面
        </Link>

        <div className="mb-10 border-b-2 border-text-main pb-6">
          <span className="text-xs font-bold text-brand-cyan tracking-widest uppercase block mb-2">{activity.type}</span>
          <h1 className="text-3xl md:text-4xl font-black text-text-main mb-3">{activity.title} — 報名表單</h1>
          <p className="text-text-muted text-sm font-medium">請填寫以下資訊完成活動報名。</p>
        </div>

        {embedFormUrl ? (
          <div className="bg-white rounded-2xl p-4 border border-border-subtle shadow-sm overflow-hidden">
            <iframe 
              src={embedFormUrl.includes('embedded=true') ? embedFormUrl : `${embedFormUrl}?embedded=true`} 
              width="100%" 
              height="800" 
              frameBorder="0" 
              marginHeight={0} 
              marginWidth={0}
              title="Google Form"
              className="w-full rounded-xl"
            >
              載入中...
            </iframe>
          </div>
        ) : isSubmitted ? (
          <div className="bg-white p-10 rounded-2xl border-2 border-text-main shadow-[8px_8px_0px_0px_rgba(44,44,44,1)] text-center space-y-6">
            <div className="w-16 h-16 bg-brand-yellow rounded-full flex items-center justify-center mx-auto text-2xl font-black text-text-main">
              ✓
            </div>
            <h2 className="text-2xl font-black text-text-main">報名資料已成功送出！</h2>
            <p className="text-text-muted font-medium">感謝您的填寫，我們已收到您的報名資訊。活動前將會透過 Email 或 LINE 發送行前通知給您。</p>
            <Link to="/activities" className="inline-block px-8 py-3 bg-brand-cyan text-white font-bold rounded-xl">
              返回活動列表
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-2xl border-2 border-text-main shadow-[8px_8px_0px_0px_rgba(44,44,44,1)] space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-text-main mb-2">姓名 *</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 border-2 border-border-subtle focus:border-text-main rounded-xl outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-text-main mb-2">學校 / 單位 *</label>
                <input required type="text" name="school" value={formData.school} onChange={handleChange} className="w-full px-4 py-3 border-2 border-border-subtle focus:border-text-main rounded-xl outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-text-main mb-2">聯絡電話 *</label>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border-2 border-border-subtle focus:border-text-main rounded-xl outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-text-main mb-2">Email *</label>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border-2 border-border-subtle focus:border-text-main rounded-xl outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-text-main mb-2">報名動機與期待</label>
              <textarea rows={3} name="motivation" value={formData.motivation} onChange={handleChange} className="w-full px-4 py-3 border-2 border-border-subtle focus:border-text-main rounded-xl outline-none" />
            </div>

            <button type="submit" className="w-full py-4 bg-brand-cyan hover:bg-[#2A9D9B] text-white font-bold text-lg rounded-xl transition-colors shadow-[4px_4px_0px_0px_rgba(44,44,44,1)]">
              確認送出報名
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
