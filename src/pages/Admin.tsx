import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Sparkles, ShieldCheck, ArrowRight, CheckCircle2, Home } from 'lucide-react';
import { UserRole, Resource, Story, Review, Registration, MediaItem, CategoryItem, TagItem } from '../types';
import { 
  getStoredActivities, ExtendedActivity,
  getStoredResources,
  getStoredStories,
  getStoredReviews,
  getStoredRegistrations,
  getStoredMedia,
  getStoredCategories,
  getStoredTags
} from '../lib/dataStore';

import AdminSidebar, { AdminTab } from '../components/admin/AdminSidebar';
import AdminHeader from '../components/admin/AdminHeader';
import DashboardOverview from '../components/admin/DashboardOverview';
import HomepageManager from '../components/admin/HomepageManager';
import ActivityManager from '../components/admin/ActivityManager';
import ArticleManager from '../components/admin/ArticleManager';
import StoryManager from '../components/admin/StoryManager';
import ReviewManager from '../components/admin/ReviewManager';
import RegistrationManager from '../components/admin/RegistrationManager';
import MediaManager from '../components/admin/MediaManager';
import CategoryTagManager from '../components/admin/CategoryTagManager';
import FeaturedManager from '../components/admin/FeaturedManager';
import SEOManager from '../components/admin/SEOManager';
import SystemSettingsManager from '../components/admin/SystemSettingsManager';

export default function Admin() {
  // Authentication State (Local account/password)
  const [isAdminAuthed, setIsAdminAuthed] = useState<boolean>(() => {
    return sessionStorage.getItem('haoshi_admin_authed') === 'true';
  });
  const [accountInput, setAccountInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // User Role State
  const [userRole, setUserRole] = useState<UserRole>('Super Admin');

  // Active Tab State
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedActivityForReg, setSelectedActivityForReg] = useState<string | undefined>(undefined);

  // Data Stores
  const [activitiesList, setActivitiesList] = useState<ExtendedActivity[]>([]);
  const [resourcesList, setResourcesList] = useState<Resource[]>([]);
  const [storiesList, setStoriesList] = useState<Story[]>([]);
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [registrationsList, setRegistrationsList] = useState<Registration[]>([]);
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [categoriesList, setCategoriesList] = useState<CategoryItem[]>([]);
  const [tagsList, setTagsList] = useState<TagItem[]>([]);

  useEffect(() => {
    setActivitiesList(getStoredActivities());
    setResourcesList(getStoredResources());
    setStoriesList(getStoredStories());
    setReviewsList(getStoredReviews());
    setRegistrationsList(getStoredRegistrations());
    setMediaList(getStoredMedia());
    setCategoriesList(getStoredCategories());
    setTagsList(getStoredTags());
  }, []);

  const handleAccountLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    if (accountInput.trim() === 'admin' && passwordInput === 'haoshi2026') {
      sessionStorage.setItem('haoshi_admin_authed', 'true');
      setIsAdminAuthed(true);
    } else {
      setLoginError('帳號或密碼錯誤！預設帳號：admin / 密碼：haoshi2026');
    }
  };

  const handleQuickFill = () => {
    setAccountInput('admin');
    setPasswordInput('haoshi2026');
    setLoginError(null);
  };

  const handleAdminLogout = () => {
    sessionStorage.removeItem('haoshi_admin_authed');
    setIsAdminAuthed(false);
  };

  const handleQuickAdd = (type: 'activity' | 'article' | 'story' | 'review') => {
    switch (type) {
      case 'activity':
        setActiveTab('activities');
        break;
      case 'article':
        setActiveTab('articles');
        break;
      case 'story':
        setActiveTab('stories');
        break;
      case 'review':
        setActiveTab('reviews');
        break;
    }
  };

  const handleOpenRegistrationsForActivity = (activityId: string) => {
    setSelectedActivityForReg(activityId);
    setActiveTab('registrations');
  };

  // 1. UNAUTHENTICATED LOGIN SCREEN
  if (!isAdminAuthed) {
    return (
      <div className="min-h-screen bg-[#FAFDFD] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border-2 border-[#222222] shadow-[8px_8px_0_#222222] p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#64EEEF] border-2 border-[#222222] flex items-center justify-center mx-auto shadow-xs text-[#222222] font-black text-xl">
              好
            </div>
            <h1 className="text-2xl font-black text-[#222222] tracking-tight">好試發聲 Platform CMS</h1>
            <p className="text-xs font-bold text-gray-500">平台營運與內容管理後台登入</p>
          </div>

          <form onSubmit={handleAccountLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-[#222222] mb-1.5">管理員帳號</label>
              <input
                type="text"
                required
                placeholder="請輸入帳號 (預設: admin)"
                value={accountInput}
                onChange={(e) => setAccountInput(e.target.value)}
                className="w-full px-4 py-3 bg-[#FAFDFD] border-2 border-[#222222] rounded-xl text-xs font-bold text-[#222222] focus:ring-2 focus:ring-[#FD7192]"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[#222222] mb-1.5">管理員密碼</label>
              <input
                type="password"
                required
                placeholder="請輸入密碼 (預設: haoshi2026)"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-4 py-3 bg-[#FAFDFD] border-2 border-[#222222] rounded-xl text-xs font-bold text-[#222222] focus:ring-2 focus:ring-[#FD7192]"
              />
            </div>

            {loginError && (
              <div className="p-3 bg-rose-50 border border-rose-300 rounded-xl text-rose-700 text-xs font-bold">
                {loginError}
              </div>
            )}

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={handleQuickFill}
                className="text-xs font-extrabold text-[#FD7192] hover:underline"
              >
                ⚡ 快速填入預設測試帳密
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#FD7192] hover:bg-[#e05677] text-white text-sm font-black rounded-xl border-2 border-[#222222] shadow-[4px_4px_0_#222222] transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#222222]"
            >
              進入後台系統 (Login)
            </button>
          </form>

          <div className="pt-2">
            <Link
              to="/"
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-gray-100 hover:bg-gray-200 text-[#222222] font-extrabold text-xs rounded-xl border border-[#222222] transition-colors shadow-xs"
            >
              <Home size={15} /> 返回好試發聲首頁
            </Link>
          </div>

          <div className="pt-4 border-t border-[#E7E7E7] text-center text-[11px] text-gray-400 font-medium">
            好試發聲 跨校學習陪伴內容平台 v1.0
          </div>
        </div>
      </div>
    );
  }

  // 2. AUTHENTICATED PLATFORM CMS DASHBOARD LAYOUT
  return (
    <div className="min-h-screen bg-[#FAFDFD] flex text-[#222222]">
      {/* Sidebar Navigation */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        onLogout={handleAdminLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Header Bar */}
        <AdminHeader
          activeTab={activeTab}
          onQuickAdd={handleQuickAdd}
          userRole={userRole}
          onLogout={handleAdminLogout}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Tab Content Body */}
        <main className="p-6 md:p-8 flex-1 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardOverview
              activities={activitiesList}
              resources={resourcesList}
              stories={storiesList}
              reviews={reviewsList}
              registrations={registrationsList}
              setActiveTab={setActiveTab}
              onQuickAdd={handleQuickAdd}
            />
          )}

          {activeTab === 'homepage' && (
            <HomepageManager />
          )}

          {activeTab === 'activities' && (
            <ActivityManager
              activities={activitiesList}
              setActivities={setActivitiesList}
              onOpenRegistrations={handleOpenRegistrationsForActivity}
            />
          )}

          {activeTab === 'articles' && (
            <ArticleManager
              resources={resourcesList}
              setResources={setResourcesList}
            />
          )}

          {activeTab === 'stories' && (
            <StoryManager
              stories={storiesList}
              setStories={setStoriesList}
            />
          )}

          {activeTab === 'reviews' && (
            <ReviewManager
              reviews={reviewsList}
              setReviews={setReviewsList}
            />
          )}

          {activeTab === 'registrations' && (
            <RegistrationManager
              registrations={registrationsList}
              setRegistrations={setRegistrationsList}
              activities={activitiesList}
              selectedActivityId={selectedActivityForReg}
            />
          )}

          {activeTab === 'media' && (
            <MediaManager
              media={mediaList}
              setMedia={setMediaList}
            />
          )}

          {activeTab === 'categories' && (
            <CategoryTagManager
              categories={categoriesList}
              setCategories={setCategoriesList}
              tags={tagsList}
              setTags={setTagsList}
            />
          )}

          {activeTab === 'featured' && (
            <FeaturedManager
              activities={activitiesList}
              setActivities={setActivitiesList}
              resources={resourcesList}
              setResources={setResourcesList}
              stories={storiesList}
              setStories={setStoriesList}
              reviews={reviewsList}
              setReviews={setReviewsList}
            />
          )}

          {activeTab === 'seo' && (
            <SEOManager />
          )}

          {activeTab === 'settings' && (
            <SystemSettingsManager
              userRole={userRole}
              setUserRole={setUserRole}
            />
          )}
        </main>
      </div>
    </div>
  );
}
