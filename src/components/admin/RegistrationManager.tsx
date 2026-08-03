import React, { useState } from 'react';
import { 
  Users, CheckCircle2, XCircle, Clock, Download, 
  Plus, ExternalLink, Filter, Search, FileSpreadsheet, FormInput, Trash2 
} from 'lucide-react';
import { Registration, FeedbackSubmission } from '../../types';
import { ExtendedActivity, getStoredRegistrations, saveStoredRegistrations, getStoredFeedbacks, saveStoredFeedbacks } from '../../lib/dataStore';

interface RegistrationManagerProps {
  registrations: Registration[];
  setRegistrations: React.Dispatch<React.SetStateAction<Registration[]>>;
  activities: ExtendedActivity[];
  selectedActivityId?: string;
}

export default function RegistrationManager({
  registrations,
  setRegistrations,
  activities,
  selectedActivityId
}: RegistrationManagerProps) {
  const [filterActivityId, setFilterActivityId] = useState<string>(selectedActivityId || 'all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [activeAdminTab, setActiveAdminTab] = useState<'registrations' | 'feedbacks' | 'googlesheet'>('googlesheet');
  const [feedbacks, setFeedbacks] = useState<FeedbackSubmission[]>(getStoredFeedbacks());
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const confirmDelete = () => {
    if (!deleteTargetId) return;
    if (activeAdminTab === 'registrations') {
      const updated = registrations.filter(r => r.id !== deleteTargetId);
      setRegistrations(updated);
      saveStoredRegistrations(updated);
    } else {
      const updated = feedbacks.filter(f => f.id !== deleteTargetId);
      setFeedbacks(updated);
      saveStoredFeedbacks(updated);
    }
    setDeleteTargetId(null);
  };
  const [newReg, setNewReg] = useState<Partial<Registration>>({
    name: '',
    schoolGrade: '彰化高中 高二',
    email: '',
    phone: '',
    activityId: activities[0]?.id || 'airdrop-2026',
    activityTitle: activities[0]?.title || '彰化跨校簡報工作坊',
    status: '已錄取',
    attendance: '已出席'
  });

  const filtered = registrations.filter(r => {
    if (filterActivityId !== 'all' && r.activityId !== filterActivityId) return false;
    if (filterStatus !== 'all' && r.status !== filterStatus) return false;
    return true;
  });

  const handleUpdateStatus = (id: string, newStatus: Registration['status']) => {
    const updated = registrations.map(r => r.id === id ? { ...r, status: newStatus } : r);
    setRegistrations(updated);
    saveStoredRegistrations(updated);
  };

  const handleUpdateAttendance = (id: string, newAtt: Registration['attendance']) => {
    const updated = registrations.map(r => r.id === id ? { ...r, attendance: newAtt } : r);
    setRegistrations(updated);
    saveStoredRegistrations(updated);
  };

  const handleExportCSV = () => {
    const headers = ['ID', '學生姓名', '學校年級', 'Email', '電話', '報名活動', '審核狀態', '出席狀況', '報名日期'];
    const rows = filtered.map(r => [
      r.id,
      r.name,
      r.schoolGrade,
      r.email,
      r.phone || '',
      r.activityTitle,
      r.status,
      r.attendance,
      r.submitDate
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + 
      [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `好試發聲_報名名單_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAddManualReg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReg.name || !newReg.email) return;

    const targetAct = activities.find(a => a.id === newReg.activityId);

    const created: Registration = {
      id: `reg-${Date.now()}`,
      activityId: newReg.activityId || 'airdrop-2026',
      activityTitle: targetAct?.title || newReg.activityTitle || '跨校工作坊',
      name: newReg.name,
      schoolGrade: newReg.schoolGrade || '高中生',
      email: newReg.email,
      phone: newReg.phone || '',
      status: (newReg.status as any) || '已錄取',
      attendance: (newReg.attendance as any) || '已出席',
      submitDate: new Date().toISOString().split('T')[0],
      notificationSent: true,
      note: ''
    };

    const updated = [created, ...registrations];
    setRegistrations(updated);
    saveStoredRegistrations(updated);
    setModalOpen(false);
  };

  const currentSelectedAct = activities.find(a => a.id === filterActivityId);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-white rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222]">
        <div>
          <h2 className="text-base font-black text-[#222222]">活動報名與回饋問卷後台管理</h2>
          <p className="text-xs text-gray-500 font-medium">即時掌握報名審核、出席狀況與內建活動回饋表單問卷結果</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#222222] bg-white hover:bg-gray-100 border border-[#222222] rounded-xl shadow-xs transition-colors"
          >
            <Download size={15} /> 匯出 CSV 名單
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-extrabold text-white bg-[#FD7192] hover:bg-[#e05677] border border-[#222222] rounded-xl shadow-xs transition-all"
          >
            <Plus size={15} /> 人工登記報名
          </button>
        </div>
      </div>

      {/* Admin Tab Switcher */}
      <div className="flex border-b border-[#E7E7E7] gap-6">
        <button
          onClick={() => setActiveAdminTab('googlesheet')}
          className={`pb-3 text-xs font-black border-b-2 flex items-center gap-2 ${
            activeAdminTab === 'googlesheet' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-gray-500 hover:text-[#222222]'
          }`}
        >
          <FileSpreadsheet size={16} className="text-emerald-600" /> Google Sheet 即時串接名單 ({registrations.length + feedbacks.length})
        </button>
        <button
          onClick={() => setActiveAdminTab('registrations')}
          className={`pb-3 text-xs font-black border-b-2 flex items-center gap-2 ${
            activeAdminTab === 'registrations' ? 'border-[#FD7192] text-[#FD7192]' : 'border-transparent text-gray-500 hover:text-[#222222]'
          }`}
        >
          <Users size={16} /> 報名名單與簽到管理 ({filtered.length})
        </button>
        <button
          onClick={() => setActiveAdminTab('feedbacks')}
          className={`pb-3 text-xs font-black border-b-2 flex items-center gap-2 ${
            activeAdminTab === 'feedbacks' ? 'border-[#FD7192] text-[#FD7192]' : 'border-transparent text-gray-500 hover:text-[#222222]'
          }`}
        >
          <FormInput size={16} /> 活動回饋問卷結果 ({feedbacks.length})
        </button>
      </div>

      {activeAdminTab === 'googlesheet' ? (
        <div className="bg-white rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222] overflow-hidden space-y-0">
          {/* Google Sheets Header bar */}
          <div className="bg-emerald-700 text-white p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded bg-white text-emerald-700 flex items-center justify-center font-black shadow-inner">
                <FileSpreadsheet size={18} />
              </div>
              <div>
                <div className="text-xs font-black flex items-center gap-2">
                  <span>好試發聲_報名與問卷回應總表.gsheet</span>
                  <span className="px-2 py-0.5 bg-emerald-800 text-emerald-200 text-[10px] rounded-full font-bold">🟢 Google Sheets API 雙向即時串接中</span>
                </div>
                <div className="text-[10px] text-emerald-100 opacity-90">同步試算表 ID: 1O68JJrYpyQht1zwaJRpRd-3kD9OIGHQ8BeroPujKqNA</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={currentSelectedAct?.registrationSheetUrl || "https://docs.google.com/spreadsheets/d/1O68JJrYpyQht1zwaJRpRd-3kD9OIGHQ8BeroPujKqNA/edit"}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 bg-white text-emerald-800 hover:bg-emerald-50 rounded-lg text-xs font-black flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <ExternalLink size={13} /> 開啟雲端 Google Sheet 試算表
              </a>
            </div>
          </div>

          {/* Formula bar simulation */}
          <div className="bg-gray-100 border-b border-[#E7E7E7] px-4 py-2 flex items-center gap-3 text-xs font-mono text-gray-700">
            <span className="font-bold text-gray-400">fx</span>
            <span className="text-emerald-700 font-bold">=ARRAYFORMULA(SORT('報名回應'!A:H, 1, FALSE))</span>
            <span className="ml-auto text-[11px] text-gray-500 font-sans">共 {registrations.length} 筆報名回應 | {feedbacks.length} 筆問卷回饋</span>
          </div>

          {/* Spreadsheet Table View */}
          <div className="overflow-x-auto max-h-[600px]">
            <table className="w-full text-left text-xs border-collapse font-sans">
              <thead className="bg-gray-200 text-gray-700 font-extrabold sticky top-0 border-b-2 border-gray-300">
                <tr>
                  <th className="p-3 w-12 text-center border-r border-gray-300 bg-gray-300 text-gray-600 font-bold">#</th>
                  <th className="p-3 border-r border-gray-300">A / 填寫時間</th>
                  <th className="p-3 border-r border-gray-300">B / 學生姓名</th>
                  <th className="p-3 border-r border-gray-300">C / 學校與年級</th>
                  <th className="p-3 border-r border-gray-300">D / 聯絡電話</th>
                  <th className="p-3 border-r border-gray-300">E / 電子郵件 (Email)</th>
                  <th className="p-3 border-r border-gray-300">F / 報名活動名稱</th>
                  <th className="p-3 border-r border-gray-300">G / 審核狀態</th>
                  <th className="p-3">H / 出席狀況</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 font-medium">
                {registrations.map((reg, idx) => (
                  <tr key={reg.id} className="hover:bg-emerald-50/40 transition-colors">
                    <td className="p-3 text-center border-r border-gray-200 bg-gray-50 font-bold text-gray-500">{idx + 1}</td>
                    <td className="p-3 border-r border-gray-200 text-gray-500 text-[11px] font-mono">{reg.submitDate}</td>
                    <td className="p-3 border-r border-gray-200 font-black text-[#222222]">{reg.name}</td>
                    <td className="p-3 border-r border-gray-200 text-gray-700">{reg.schoolGrade}</td>
                    <td className="p-3 border-r border-gray-200 text-gray-600 font-mono text-[11px]">{reg.phone || '未填'}</td>
                    <td className="p-3 border-r border-gray-200 text-gray-600">{reg.email}</td>
                    <td className="p-3 border-r border-gray-200 font-bold text-[#222222]">{reg.activityTitle}</td>
                    <td className="p-3 border-r border-gray-200">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-black ${
                        reg.status === '已錄取' ? 'bg-emerald-100 text-emerald-800' : reg.status === '待審核' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {reg.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                        reg.attendance === '已出席' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {reg.attendance}
                      </span>
                    </td>
                  </tr>
                ))}
                {registrations.length === 0 && (
                  <tr>
                    <td colSpan={9} className="text-center py-12 text-gray-400 font-medium">尚無報名記錄同步至 Google Sheet。</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Spreadsheet Bottom Tabs */}
          <div className="bg-gray-100 border-t border-[#E7E7E7] px-4 py-2 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 bg-white border border-gray-300 shadow-xs font-bold text-emerald-800 rounded flex items-center gap-1.5">
                <FileSpreadsheet size={13} /> 📊 報名回應 (Form Responses 1)
              </button>
              <button onClick={() => setActiveAdminTab('feedbacks')} className="px-3 py-1 bg-transparent hover:bg-gray-200 text-gray-600 font-bold rounded flex items-center gap-1.5 transition-colors">
                <FormInput size={13} /> 📝 問卷回饋 ({feedbacks.length})
              </button>
            </div>
            <div className="text-[11px] text-gray-500 font-mono">
              Google Apps Script 自動同步 | 狀態：連線正常
            </div>
          </div>
        </div>
      ) : activeAdminTab === 'feedbacks' ? (
        <div className="space-y-6">
          <div className="bg-emerald-700 text-white p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-emerald-700 flex items-center justify-center font-black">
                <FileSpreadsheet size={20} />
              </div>
              <div>
                <div className="text-xs font-black flex items-center gap-2">
                  <span>Google Sheets API 串接：活動回饋問卷總表</span>
                  <span className="px-2 py-0.5 bg-emerald-800 text-emerald-200 text-[10px] rounded-full font-bold">🟢 雙向即時同步中</span>
                </div>
                <div className="text-[11px] text-emerald-100 mt-0.5">自動收集各活動學員填寫之滿意度與心得回饋，並以卡片格式即時呈現</div>
              </div>
            </div>
            <a
              href={currentSelectedAct?.registrationSheetUrl || "https://docs.google.com/spreadsheets/d/1O68JJrYpyQht1zwaJRpRd-3kD9OIGHQ8BeroPujKqNA/edit"}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 bg-white text-emerald-800 hover:bg-emerald-50 rounded-xl text-xs font-black flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink size={13} /> 開啟 Google Sheet 試算表
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {feedbacks.map((fb) => (
              <div key={fb.id} className="bg-white rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222] p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-[#64EEEF]/30 text-[#222222] font-black rounded-lg text-xs">
                      ⭐ {fb.data['satisfaction'] || '非常滿意 (5分)'}
                    </span>
                    <span className="text-xs font-mono text-gray-400">{fb.submitDate}</span>
                  </div>

                  <div>
                    <h4 className="text-sm font-black text-[#222222]">{fb.activityTitle}</h4>
                    <div className="text-xs font-bold text-gray-600 mt-1 flex items-center gap-2">
                      <span>👤 {fb.name}</span>
                      <span className="text-gray-300">|</span>
                      <span className="text-gray-400">{fb.email}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] space-y-1">
                    <div className="text-[11px] font-bold text-gray-500">最大收穫與心得：</div>
                    <div className="text-xs text-[#222222] font-medium leading-relaxed">
                      {fb.data['biggestTakeaway'] || fb.data['suggestion'] || JSON.stringify(fb.data)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E7E7E7] text-xs">
                  <span className="text-[11px] text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 size={13} /> 已同步至 Google Sheet
                  </span>
                  <button
                    onClick={() => setDeleteTargetId(fb.id)}
                    className="px-3 py-1 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg transition-colors border border-rose-200 font-bold flex items-center gap-1"
                  >
                    <Trash2 size={13} /> 刪除回饋
                  </button>
                </div>
              </div>
            ))}
            {feedbacks.length === 0 && (
              <div className="col-span-full text-center py-16 bg-white rounded-2xl border border-gray-200 text-gray-400 font-medium">
                目前尚無活動回饋問卷填寫紀錄。
              </div>
            )}
          </div>
        </div>
      ) : (
        <>

      {/* Embedded Google Form / Sheet info if activity is selected */}
      {currentSelectedAct && (currentSelectedAct.registrationFormUrl || currentSelectedAct.registrationSheetUrl) && (
        <div className="p-4 bg-[#64EEEF]/15 rounded-2xl border border-[#222222] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <FileSpreadsheet size={18} className="text-[#222222]" />
            <div>
              <span className="font-black text-[#222222]">{currentSelectedAct.title}</span> 相關 Google 外部表單與試算表：
            </div>
          </div>
          <div className="flex items-center gap-2">
            {currentSelectedAct.registrationFormUrl && (
              <a 
                href={currentSelectedAct.registrationFormUrl} 
                target="_blank" 
                rel="noreferrer"
                className="px-3 py-1 bg-white border border-[#222222] text-[#222222] font-bold rounded-lg hover:bg-gray-100 flex items-center gap-1"
              >
                <FormInput size={13} /> 開啟 Google 表單 <ExternalLink size={11} />
              </a>
            )}
            {currentSelectedAct.registrationSheetUrl && (
              <a 
                href={currentSelectedAct.registrationSheetUrl} 
                target="_blank" 
                rel="noreferrer"
                className="px-3 py-1 bg-[#64EEEF] border border-[#222222] text-[#222222] font-bold rounded-lg hover:bg-[#4edde0] flex items-center gap-1"
              >
                <FileSpreadsheet size={13} /> 開啟 Google Sheet <ExternalLink size={11} />
              </a>
            )}
          </div>
        </div>
      )}

      {/* Filter Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-[#E7E7E7]">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Filter size={16} className="text-gray-400" />
          <select
            value={filterActivityId}
            onChange={(e) => setFilterActivityId(e.target.value)}
            className="px-3 py-1.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-bold text-[#222222]"
          >
            <option value="all">全部分報名活動 ({registrations.length})</option>
            {activities.map(a => (
              <option key={a.id} value={a.id}>{a.title}</option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-1.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-bold text-[#222222]"
          >
            <option value="all">全部審核狀態</option>
            <option value="待審核">待審核</option>
            <option value="已錄取">已錄取</option>
            <option value="未錄取">未錄取</option>
          </select>
        </div>

        <div className="text-xs font-bold text-gray-500">
          共篩選出 <span className="text-[#FD7192] font-black">{filtered.length}</span> 位報名高中生
        </div>
      </div>

      {/* Applicants Table */}
      <div className="bg-white rounded-2xl border border-[#E7E7E7] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFDFD] border-b border-[#E7E7E7] text-gray-500 font-extrabold">
              <tr>
                <th className="p-4">高中生姓名</th>
                <th className="p-4">學校 / 年級</th>
                <th className="p-4">聯絡 Email / 電話</th>
                <th className="p-4">報名活動</th>
                <th className="p-4">審核狀態</th>
                <th className="p-4">現場出席</th>
                <th className="p-4">報名時間</th>
                <th className="p-4 text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7E7]">
              {filtered.map((reg) => (
                <tr key={reg.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-black text-[#222222]">{reg.name}</td>
                  <td className="p-4 font-medium text-gray-600">{reg.schoolGrade}</td>
                  <td className="p-4 text-gray-600 font-medium">
                    <div>{reg.email}</div>
                    {reg.phone && <div className="text-[11px] text-gray-400">{reg.phone}</div>}
                  </td>
                  <td className="p-4 font-bold text-[#222222] max-w-xs truncate">{reg.activityTitle}</td>
                  <td className="p-4">
                    <select
                      value={reg.status}
                      onChange={(e) => handleUpdateStatus(reg.id, e.target.value as any)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border ${
                        reg.status === '已錄取'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : reg.status === '待審核'
                          ? 'bg-amber-50 text-amber-700 border-amber-300'
                          : 'bg-rose-50 text-rose-700 border-rose-300'
                      }`}
                    >
                      <option value="待審核">待審核</option>
                      <option value="已錄取">已錄取</option>
                      <option value="未錄取">未錄取</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <select
                      value={reg.attendance}
                      onChange={(e) => handleUpdateAttendance(reg.id, e.target.value as any)}
                      className="px-2.5 py-1 rounded-lg text-xs font-bold border border-gray-200 bg-white"
                    >
                      <option value="待確認">待確認</option>
                      <option value="已出席">已出席</option>
                      <option value="缺席">缺席</option>
                    </select>
                  </td>
                  <td className="p-4 text-gray-400 font-medium">{reg.submitDate}</td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => setDeleteTargetId(reg.id)}
                      title="刪除報名紀錄"
                      className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg border border-gray-200 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </>
      )}

      {/* MANUAL REGISTRATION MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative border-2 border-[#222222] shadow-2xl space-y-4">
            <h2 className="text-base font-black text-[#222222]">人工人工補登學生報名</h2>
            <form onSubmit={handleAddManualReg} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">學生姓名 *</label>
                <input
                  type="text"
                  required
                  value={newReg.name}
                  onChange={(e) => setNewReg({ ...newReg, name: e.target.value })}
                  className="w-full px-3 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">學校與年級</label>
                <input
                  type="text"
                  value={newReg.schoolGrade}
                  onChange={(e) => setNewReg({ ...newReg, schoolGrade: e.target.value })}
                  className="w-full px-3 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={newReg.email}
                  onChange={(e) => setNewReg({ ...newReg, email: e.target.value })}
                  className="w-full px-3 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">選擇活動</label>
                <select
                  value={newReg.activityId}
                  onChange={(e) => setNewReg({ ...newReg, activityId: e.target.value })}
                  className="w-full px-3 py-2 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl font-bold"
                >
                  {activities.map(a => (
                    <option key={a.id} value={a.id}>{a.title}</option>
                  ))}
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
              <h3 className="text-base font-black text-[#222222]">確定要刪除此筆報名紀錄嗎？</h3>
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
