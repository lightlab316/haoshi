import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, ArrowRight, ExternalLink } from 'lucide-react';
import { ExtendedActivity } from '../lib/dataStore';

interface Props {
  activity: ExtendedActivity;
  featured?: boolean;
  key?: React.Key;
}

export default function ActivityCard({ activity, featured = false }: Props) {
  const isClosed = activity.status === '報名截止' || activity.status === '活動結束';
  const isOpen = activity.status === '開放報名' || activity.status === '即將額滿';

  return (
    <div className={`group bg-white rounded-2xl border border-[#E7E7E7] hover:border-[#222222] overflow-hidden flex flex-col hover:shadow-md transition-all ${featured ? 'md:col-span-2 md:flex-row' : ''}`}>
      
      {/* Cover */}
      <div className={`relative overflow-hidden bg-gray-100 border-b md:border-b-0 ${featured ? 'md:border-r border-[#E7E7E7] md:w-1/2 aspect-[16/10]' : 'aspect-[16/10] border-[#E7E7E7]'}`}>
        <img 
          src={activity.coverImage} 
          alt={activity.title}
          className={`w-full h-full object-cover transition-transform duration-500 ${isClosed ? 'grayscale opacity-75' : 'group-hover:scale-105'}`}
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-3 py-1 text-xs font-extrabold rounded-lg shadow-xs ${
            isOpen ? 'bg-[#FD7192] text-white' : 'bg-[#222222] text-white'
          }`}>
            {activity.status}
          </span>
          <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-[#222222] border border-[#222222] text-xs font-bold rounded-lg shadow-xs">
            {activity.type}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className={`p-6 flex flex-col flex-1 ${featured ? 'md:w-1/2' : ''}`}>
        <div className="flex items-center gap-2 text-xs font-bold text-[#FD7192] mb-2">
          <Calendar size={14} /> {activity.date}
        </div>

        <h3 className="text-xl font-black text-[#222222] mb-3 leading-snug group-hover:text-[#FD7192] transition-colors">
          {activity.title}
        </h3>

        <p className="text-xs sm:text-sm text-gray-600 font-medium line-clamp-2 leading-relaxed mb-6">
          {activity.purpose}
        </p>

        <div className="mt-auto space-y-2 text-xs text-gray-600 font-medium mb-6">
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-gray-400 shrink-0" />
            <span className="truncate">{activity.location} ({activity.format})</span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={14} className="text-gray-400 shrink-0" />
            <span className="truncate">{activity.targetAudience}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-[#E7E7E7] flex flex-wrap items-center justify-between gap-2">
          <Link
            to={`/activities/${activity.id}`}
            className="text-xs font-extrabold text-[#222222] hover:text-[#FD7192] inline-flex items-center gap-1 transition-colors"
          >
            查看詳情 <ArrowRight size={14} />
          </Link>

          <div className="flex items-center gap-2">
            {isOpen && (
              <Link
                to={`/activities/${activity.id}`}
                className="px-4 py-2 bg-[#64EEEF] hover:bg-[#4edde0] text-[#222222] border border-[#222222] text-xs font-extrabold rounded-xl transition-colors shadow-xs"
              >
                線上報名
              </Link>
            )}

            {activity.feedbackFormUrl && (
              <a
                href={activity.feedbackFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 bg-[#FCCE02]/20 text-[#222222] hover:bg-[#FCCE02]/40 text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1 border border-[#222222]"
              >
                填寫回饋 <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

