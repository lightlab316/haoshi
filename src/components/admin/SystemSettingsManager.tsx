import React, { useState } from 'react';
import { 
  Settings, Shield, Lock, Mail, Code, Sparkles, CheckCircle2, Save, Users, BookOpen, Layers 
} from 'lucide-react';
import { UserRole } from '../../types';
import { 
  getNotificationSettings, saveNotificationSettings, NotificationSettings 
} from '../../lib/dataStore';

interface SystemSettingsManagerProps {
  userRole: UserRole;
  setUserRole: React.Dispatch<React.SetStateAction<UserRole>>;
}

export default function SystemSettingsManager({ userRole, setUserRole }: SystemSettingsManagerProps) {
  const [notifConfig, setNotifConfig] = useState<NotificationSettings>(getNotificationSettings());
  const [emailInput, setEmailInput] = useState('');
  const [toast, setToast] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);

  const handleAddEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !emailInput.includes('@')) return;

    const updated = {
      ...notifConfig,
      emails: [...notifConfig.emails, emailInput.trim()]
    };
    setNotifConfig(updated);
    saveNotificationSettings(updated);
    setEmailInput('');
  };

  const handleRemoveEmail = (email: string) => {
    const updated = {
      ...notifConfig,
      emails: notifConfig.emails.filter(e => e !== email)
    };
    setNotifConfig(updated);
    saveNotificationSettings(updated);
  };

  const handleSaveNotif = () => {
    saveNotificationSettings(notifConfig);
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-white rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222]">
        <div>
          <h2 className="text-base font-black text-[#222222]">系統設定、角色權限與擴充藍圖</h2>
          <p className="text-xs text-gray-500 font-medium">切換管理角色權限、設定 Email 通知與未來 3 年平台經營發展規劃</p>
        </div>
        {toast && (
          <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 animate-pulse">
            <CheckCircle2 size={16} /> 已成功儲存系統設定！
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: ROLE SWITCHER & NOTIFICATIONS */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* ROLE SWITCHER */}
          <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] space-y-4">
            <h3 className="text-sm font-black text-[#222222] flex items-center gap-2 pb-3 border-b border-[#E7E7E7]">
              <Shield size={16} className="text-[#FD7192]" /> 角色權限模擬切換 (Role Access Control)
            </h3>
            <p className="text-xs text-gray-500 font-medium">
              平台支援三級權限控制，方便團隊幹部、內容編輯與志工共同管理：
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { role: 'Super Admin' as UserRole, desc: '全功能最高權限 (發布、刪除、系統設定)' },
                { role: 'Editor' as UserRole, desc: '內容編輯權限 (編輯活動、文章、故事與審核名單)' },
                { role: 'Volunteer' as UserRole, desc: '志工草稿權限 (協助撰寫文章草稿與登記報名)' }
              ].map(r => (
                <button
                  key={r.role}
                  type="button"
                  onClick={() => setUserRole(r.role)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    userRole === r.role
                      ? 'bg-[#FD7192] text-white border-[#222222] shadow-xs'
                      : 'bg-[#FAFDFD] text-gray-700 border-[#E7E7E7] hover:border-gray-400'
                  }`}
                >
                  <div className="font-extrabold text-xs mb-1">{r.role}</div>
                  <div className={`text-[10px] leading-relaxed ${userRole === r.role ? 'text-white/90 font-bold' : 'text-gray-500'}`}>
                    {r.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* ADMIN ACCOUNT SECURITY */}
          <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] space-y-3">
            <h3 className="text-sm font-black text-[#222222] flex items-center gap-2 pb-3 border-b border-[#E7E7E7]">
              <Lock size={16} className="text-[#64EEEF]" /> 管理員登入密碼資訊
            </h3>
            <div className="p-4 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] text-xs font-medium space-y-2">
              <div>預設管理帳號：<span className="font-mono font-bold text-[#222222]">admin</span></div>
              <div>預設管理密碼：<span className="font-mono font-bold text-[#222222]">haoshi2026</span></div>
              <div className="text-[11px] text-gray-400">已依需求移除 Google 登入驗證，僅保留最高管理員帳密登入機制。</div>
            </div>
          </div>

          {/* EMAIL NOTIFICATIONS & APPS SCRIPT */}
          <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] space-y-4">
            <h3 className="text-sm font-black text-[#222222] flex items-center gap-2 pb-3 border-b border-[#E7E7E7]">
              <Mail size={16} className="text-[#FCCE02]" /> 報名與反饋 Email 自動通知
            </h3>

            <form onSubmit={handleAddEmail} className="flex gap-2">
              <input
                type="email"
                placeholder="輸入接收通知的 Email..."
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full px-3.5 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#222222] text-white text-xs font-extrabold rounded-xl shrink-0"
              >
                新增 Email
              </button>
            </form>

            <div className="space-y-2">
              {notifConfig.emails.map(email => (
                <div key={email} className="p-3 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] flex items-center justify-between text-xs">
                  <span className="font-extrabold text-[#222222]">{email}</span>
                  <button
                    onClick={() => handleRemoveEmail(email)}
                    className="text-rose-500 hover:underline font-bold"
                  >
                    移除
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowCodeModal(true)}
              className="w-full py-2.5 bg-[#64EEEF]/20 hover:bg-[#64EEEF]/40 border border-[#222222] text-[#222222] text-xs font-extrabold rounded-xl flex items-center justify-center gap-2"
            >
              <Code size={15} /> 產生 Google Apps Script 自動寄信程式碼
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: 3-YEAR EXPANSION ROADMAP */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] space-y-4">
            <h3 className="text-sm font-black text-[#222222] flex items-center gap-2 pb-3 border-b border-[#E7E7E7]">
              <Sparkles size={16} className="text-[#FD7192]" /> 未來 3 年平台經營擴充藍圖 (Roadmap)
            </h3>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              好試發聲預留了高度模組化擴充介面，當未來導入正式雲端數據庫時，可無縫解鎖以下經營模組：
            </p>

            <div className="space-y-3">
              {[
                { title: '👤 會員系統與學生個人檔案', desc: '高中生註冊登入、累積工作坊學習時數與證書。' },
                { title: '🤝 志工與學友交流平台', desc: '大學生學長姐陪伴媒合、線上即時問答板。' },
                { title: '📩 電子報訂閱與簡訊提醒', desc: '活動前簡訊自動提醒、定期推送 18 學群新知。' },
                { title: '🎥 線上影音課程與直播', desc: ' Canav 簡報實作線上影片庫與即時問答互動。' },
                { title: '📁 PDF 免費教材下載區', desc: '備審檔案範本、特質牌卡 PDF 免費索取。' },
                { title: '🤖 AI 履歷與簡報健檢工具', desc: '整合 Gemini API 為高中生簡報給予自動建議。' },
                { title: '📚 跨校線上讀書會社群', desc: '自主學習小組與進度回報打卡機制。' },
                { title: '🎓 全台校園大使計畫', desc: '校園宣傳大使專屬任務板與宣傳物資申請。' }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] hover:border-[#222222] transition-colors">
                  <div className="text-xs font-black text-[#222222]">{item.title}</div>
                  <div className="text-[11px] text-gray-500 font-medium mt-1 leading-normal">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* APPS SCRIPT CODE MODAL */}
      {showCodeModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 relative border-2 border-[#222222] shadow-2xl space-y-4">
            <h2 className="text-base font-black text-[#222222]">Google Apps Script 自動寄信程式碼範本</h2>
            <p className="text-xs text-gray-500 font-medium">
              將下方 JavaScript 貼入您 Google Form 後台的 Apps Script 編輯器，當有學生填表時將自動發送 Notify Email：
            </p>
            <pre className="p-4 bg-[#222222] text-[#64EEEF] rounded-xl text-[11px] font-mono overflow-x-auto leading-relaxed">
{`function onFormSubmit(e) {
  var recipient = "${notifConfig.emails[0] || 'admin@haoshi.tw'}";
  var subject = "【好試發聲 Notification】收到新的高中生活動報名表單！";
  var body = "親愛的團隊夥伴：\\n\\n有新的高中生填寫了活動報名表單，請至 Platform CMS 查看審核。\\n\\n好試發聲平台系統";
  
  MailApp.sendEmail(recipient, subject, body);
}`}
            </pre>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowCodeModal(false)}
                className="px-5 py-2 bg-[#FD7192] text-white font-extrabold text-xs rounded-xl border border-[#222222]"
              >
                關閉視窗
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
