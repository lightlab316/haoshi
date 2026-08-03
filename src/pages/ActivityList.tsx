import React, { useState, useEffect } from 'react';
import ActivityCard from '../components/ActivityCard';
import { getStoredActivities, ExtendedActivity } from '../lib/dataStore';
import { Calendar, Search } from 'lucide-react';

export default function ActivityList() {
  const [activitiesList, setActivitiesList] = useState<ExtendedActivity[]>([]);
  const [selectedStatus, setSelectedStatus] = useState('全部');
  const [selectedType, setSelectedType] = useState('全部');

  useEffect(() => {
    setActivitiesList(getStoredActivities());
  }, []);

  const filteredActivities = activitiesList.filter(act => {
    const matchesStatus = selectedStatus === '全部' || act.status === selectedStatus;
    const matchesType = selectedType === '全部' || act.type === selectedType;
    return matchesStatus && matchesType;
  });

  return (
    <div className="bg-[#FAFDFD] min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Banner */}
        <div className="bg-white border-2 border-[#222222] shadow-[6px_6px_0_#222222] rounded-3xl p-8 md:p-12 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#64EEEF]/20 text-[#222222] border border-[#64EEEF] text-xs font-extrabold rounded-full mb-4">
              <Calendar size={14} className="text-[#FD7192]" /> 好試發聲 活動列表
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-[#222222] mb-4 tracking-tight">
              近期活動資訊
            </h1>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              探索好試發聲專為高中生打造的工作坊、交流沙龍與生涯講座。<br className="hidden sm:block"/>
              所有的活動皆全額免費，歡迎跨出第一步報名參加！
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-[#E7E7E7]">
          
          {/* Status Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
            {['全部', '開放報名', '即將額滿', '活動結束'].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap ${
                  selectedStatus === status
                    ? 'bg-[#FD7192] text-white border border-[#222222] shadow-xs'
                    : 'bg-white border border-[#E7E7E7] text-gray-700 hover:bg-gray-100'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Type Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-600 whitespace-nowrap">活動類型：</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-white border border-[#222222] text-[#222222] text-xs sm:text-sm font-bold rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#FD7192]"
            >
              <option value="全部">全部類型</option>
              <option value="學習與能力">學習與能力</option>
              <option value="升學與生涯">升學與生涯</option>
              <option value="交流與陪伴">交流與陪伴</option>
              <option value="青年參與">青年參與</option>
            </select>
          </div>
        </div>

        {/* List Grid */}
        {filteredActivities.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-[#E7E7E7] text-gray-500 font-bold">
            目前沒有符合條件的活動紀錄。
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredActivities.map((activity, idx) => (
              <ActivityCard 
                key={activity.id} 
                activity={activity} 
                featured={idx === 0 && selectedStatus === '全部' && selectedType === '全部'}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
