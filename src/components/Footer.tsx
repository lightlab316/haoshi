import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Instagram, ArrowUp } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAFDFD] border-t border-[#E7E7E7] mt-auto relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <Logo size="md" />
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed font-medium">
              好試發聲是一個陪伴高中生成長的平台。<br/>
              透過工作坊、生涯探索、學長姐分享、交流活動與學習資源，協助高中生探索未來、培養能力並建立自信。
            </p>
          </div>
          
          <div className="md:col-span-1">
            <h3 className="font-bold text-[#222222] mb-6 tracking-widest text-sm">網站導覽</h3>
            <ul className="space-y-3 text-sm font-medium">
              <li><Link to="/activities" className="text-gray-600 hover:text-[#FD7192] transition-colors">近期活動</Link></li>
              <li><Link to="/resources" className="text-gray-600 hover:text-[#FD7192] transition-colors">學習資源</Link></li>
              <li><Link to="/stories" className="text-gray-600 hover:text-[#FD7192] transition-colors">高中生故事</Link></li>
              <li><Link to="/reviews" className="text-gray-600 hover:text-[#FD7192] transition-colors">活動回顧</Link></li>
              <li><Link to="/about" className="text-gray-600 hover:text-[#FD7192] transition-colors">關於好試發聲</Link></li>
              <li><Link to="/admin" className="text-gray-400 hover:text-gray-600 transition-colors text-xs">後台管理</Link></li>
            </ul>
          </div>

          <div className="md:col-span-1">
            <h3 className="font-bold text-[#222222] mb-6 tracking-widest text-sm">參與陪伴</h3>
            <ul className="space-y-3 text-sm font-medium">
              <li><Link to="/activities" className="text-gray-600 hover:text-[#FD7192] transition-colors">參加活動</Link></li>
              <li><Link to="/resources" className="text-gray-600 hover:text-[#FD7192] transition-colors">閱讀資源</Link></li>
              <li><Link to="/cooperate" className="text-gray-600 hover:text-[#FD7192] transition-colors">成為志工 / 學長姐</Link></li>
              <li><Link to="/cooperate" className="text-gray-600 hover:text-[#FD7192] transition-colors">學校與單位合作</Link></li>
            </ul>
          </div>
          
          <div className="md:col-span-1">
            <h3 className="font-bold text-[#222222] mb-6 tracking-widest text-sm">聯絡與追蹤</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:tryitbest2023@gmail.com" className="flex items-center gap-3 text-gray-600 hover:text-[#FD7192] text-sm font-medium transition-colors">
                  <Mail size={16} className="text-[#FD7192]" /> tryitbest2023@gmail.com
                </a>
              </li>
              <li>
                <a href="https://instagram.com/genz.chw" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-[#FD7192] text-sm font-medium transition-colors">
                  <Instagram size={16} className="text-[#FD7192]" /> @genz.chw
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-[#E7E7E7] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs font-medium tracking-wide">
            &copy; {new Date().getFullYear()} 好試發聲 陪伴高中生探索未來的平台. All rights reserved.
          </p>
        </div>

        <button 
          onClick={scrollToTop}
          className="absolute bottom-8 right-8 w-10 h-10 rounded-full border border-[#222222] bg-white flex items-center justify-center text-[#222222] hover:bg-[#FD7192] hover:text-white transition-all shadow-[2px_2px_0_#222222]"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
}

