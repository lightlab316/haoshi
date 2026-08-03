import React from 'react';

export default function Cooperate() {
  const options = [
    {
      title: '學校與單位合作',
      desc: '我們歡迎彰化在地的高中職、大專院校、NPO 及企業單位與我們共同舉辦活動、講座或工作坊，共享資源，擴大影響力。',
      btn: '提案合作',
      color: 'bg-brand-cyan'
    },
    {
      title: '成為志工或學長姐',
      desc: '曾經受過幫助，現在想回饋？或是認同我們的理念，想一起為彰化青年盡一份心力？歡迎加入我們的志工團隊！',
      btn: '加入我們',
      color: 'bg-brand-yellow'
    },
    {
      title: '講師與資源贊助',
      desc: '如果你擁有專業技能願意與青年分享，或是有場地、設備、資金等資源願意贊助好試發聲，我們非常期待與您聯繫。',
      btn: '聯絡我們',
      color: 'bg-brand-pink'
    }
  ];

  return (
    <div className="py-20 md:py-32 bg-bg-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 md:mb-24 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black text-text-main mb-8 tracking-tight">合作與參與</h1>
          <p className="text-xl text-text-muted leading-relaxed font-medium">
            一個人的力量有限，但一群人可以走得很遠。好試發聲期待與各界夥伴攜手，共同打造更完善的青年成長生態圈。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {options.map((opt, idx) => (
            <div key={idx} className="flex flex-col bg-white border-2 border-text-main p-8 shadow-[8px_8px_0px_0px_rgba(44,44,44,1)]">
              <div className={`w-12 h-12 ${opt.color} mb-8 border-2 border-text-main rounded-full`}></div>
              <h3 className="text-2xl font-black text-text-main mb-4 tracking-tight">{opt.title}</h3>
              <p className="text-text-muted leading-relaxed font-medium mb-10 flex-grow">
                {opt.desc}
              </p>
              <button className="w-full py-4 text-base font-bold text-text-main border-2 border-text-main hover:bg-text-main hover:text-white transition-colors">
                {opt.btn}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
