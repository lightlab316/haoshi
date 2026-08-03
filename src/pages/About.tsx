import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Sparkles, Users, ArrowRight, ShieldCheck, Smile, Target, Compass } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-[#FAFDFD] min-h-screen py-12 md:py-20 text-[#222222]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Hero */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#64EEEF]/20 text-[#222222] border border-[#64EEEF] text-xs font-extrabold rounded-full mb-6">
            <Heart size={14} className="text-[#FD7192]" /> 關於好試發聲
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-[#222222] mb-6 tracking-tight leading-tight">
            陪伴高中生探索未來的成長平台
          </h1>
          <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed max-w-2xl mx-auto">
            我們相信，每一個高中生都值得在迷惘中獲得真誠的陪伴與支持。<br/>
            不是告訴你標準答案，而是陪你一起尋找屬於自己的方向。
          </p>
        </div>

        {/* Story Section 1: 為什麼發起好試發聲 */}
        <div className="bg-white rounded-3xl border-2 border-[#222222] shadow-[6px_6px_0_#222222] p-8 md:p-12 mb-12 space-y-6">
          <div className="flex items-center gap-3 text-[#FD7192] font-black text-xs uppercase tracking-widest">
            <Compass size={18} /> Our Story
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-[#222222]">為什麼發起好試發聲？</h2>
          
          <div className="text-sm md:text-base text-gray-700 leading-relaxed font-medium space-y-4">
            <p>
              高中時期，大家常說「好好念書，考上好大學就好」。但面對學群選擇、備審學習歷程、未來職涯與個人自信時，許多高中生卻常感到迷惘，找不到可以安心討論的大人或資源。
            </p>
            <p>
              好試發聲由一群關注青少年成長的大學生與青年共同發起。我們曾經也是那個迷惘的高中生，因此深知「有一個可以試錯、可以真誠發問的陪伴環境」有多麼重要。
            </p>
            <p>
              我們不是官僚組織，也不是政府宣傳網站，而是一個真誠站在高中生身邊的探索基地。
            </p>
          </div>
        </div>

        {/* Section 2: 我們如何陪伴你 */}
        <div className="mb-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-[#222222] mb-3">我們如何陪伴你？</h2>
            <p className="text-sm text-gray-600 font-medium">
              透過多元的線上資源與實體活動，陪你一步步建立自信。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] hover:border-[#222222] space-y-3 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#FD7192] text-white border border-[#222222] flex items-center justify-center font-extrabold text-sm shadow-xs">
                01
              </div>
              <h3 className="text-lg font-black text-[#222222]">實體成長工作坊</h3>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                圍繞 Canva 簡報、AI 工具應用、溝通表達與備審整理，提供無壓力且充滿鼓勵的實作體驗。
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] hover:border-[#222222] space-y-3 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#64EEEF] text-[#222222] border border-[#222222] flex items-center justify-center font-extrabold text-sm shadow-xs">
                02
              </div>
              <h3 className="text-lg font-black text-[#222222]">學長姐探索沙龍</h3>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                邀請跨領域的大學生與青年前輩，真實分享選擇心路歷程與大學生活，解答你的科系疑慮。
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] hover:border-[#222222] space-y-3 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#FCCE02] text-[#222222] border border-[#222222] flex items-center justify-center font-extrabold text-sm shadow-xs">
                03
              </div>
              <h3 className="text-lg font-black text-[#222222]">免費學習資源資料庫</h3>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                彙整高中生存必備的自學手冊，包含簡報視覺設計、時間管理、學習歷程與備審亮點打造。
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] hover:border-[#222222] space-y-3 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#222222] text-white border border-[#222222] flex items-center justify-center font-extrabold text-sm shadow-xs">
                04
              </div>
              <h3 className="text-lg font-black text-[#222222]">跨校夥伴成長社群</h3>
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                結識來自不同學校、同樣渴望成長與嘗試的高中夥伴，彼此加油打氣，不再孤軍奮戰。
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: 團隊的三大真誠承諾 */}
        <div className="bg-white border-2 border-[#222222] shadow-[6px_6px_0_#222222] rounded-3xl p-8 md:p-12 mb-16 space-y-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-black text-[#222222] mb-3">我們的真誠承諾</h2>
            <p className="text-sm text-gray-600 font-bold">
              給每一個造訪好試發聲的高中生
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#64EEEF]/20 border border-[#64EEEF] text-[#222222] flex items-center justify-center mx-auto">
                <Smile size={24} className="text-[#FD7192]" />
              </div>
              <h3 className="font-black text-[#222222] text-base">尊重你的獨特性</h3>
              <p className="text-xs text-gray-600 font-medium">沒有標準答案，鼓勵你嘗試並發展屬於自己的天賦亮點。</p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#64EEEF]/20 border border-[#64EEEF] text-[#222222] flex items-center justify-center mx-auto">
                <ShieldCheck size={24} className="text-[#FD7192]" />
              </div>
              <h3 className="font-black text-[#222222] text-base">安全包容的氛圍</h3>
              <p className="text-xs text-gray-600 font-medium">在工作坊中可以放心發問與嘗試，不會有人評斷你的表現。</p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#64EEEF]/20 border border-[#64EEEF] text-[#222222] flex items-center justify-center mx-auto">
                <Target size={24} className="text-[#FD7192]" />
              </div>
              <h3 className="font-black text-[#222222] text-base">持續的陪伴成長</h3>
              <p className="text-xs text-gray-600 font-medium">活動結束不是終點，我們提供隨查資源與長期溝通管道。</p>
            </div>
          </div>
        </div>

        {/* Section 4: 參與與合作 */}
        <div className="bg-white rounded-3xl border border-[#E7E7E7] p-8 md:p-12 text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-black text-[#222222]">想一起參與好試發聲嗎？</h2>
          <p className="text-sm text-gray-600 font-medium max-w-xl mx-auto">
            無論你是渴望參加活動的高中生、想分享經驗的大學學長姐，或是希望合作的學校單位，都歡迎與我們聯絡！
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <Link 
              to="/activities"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#FD7192] hover:bg-[#e05677] text-white border border-[#222222] font-extrabold rounded-xl text-sm transition-colors shadow-xs"
            >
              參加近期活動
            </Link>
            <Link 
              to="/cooperate"
              className="w-full sm:w-auto px-6 py-3.5 bg-[#64EEEF] hover:bg-[#4edde0] text-[#222222] border border-[#222222] font-extrabold rounded-xl text-sm transition-colors shadow-xs"
            >
              成為志工 / 合作聯繫
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
