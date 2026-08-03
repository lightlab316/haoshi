import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Tag, Share2, Instagram, CheckCircle2, ArrowRight, BookOpen, ExternalLink } from 'lucide-react';
import { getStoredResources, getStoredActivities, ExtendedActivity } from '../lib/dataStore';
import { Resource } from '../types';

export default function ResourceDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [resource, setResource] = useState<Resource | null>(null);
  const [activities, setActivities] = useState<ExtendedActivity[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const resourcesList = getStoredResources();
    const found = resourcesList.find(r => r.id === id);
    if (found) {
      setResource(found);
    }
    setActivities(getStoredActivities());
  }, [id]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!resource) {
    return (
      <div className="min-h-screen bg-[#FAFDFD] flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl border-2 border-[#222222] text-center max-w-md w-full shadow-[4px_4px_0_#222222]">
          <BookOpen className="w-12 h-12 text-[#FD7192] mx-auto mb-4" />
          <h2 className="text-xl font-black text-[#222222] mb-2">找不到該學習資源文章</h2>
          <p className="text-gray-500 text-sm mb-6">可能文章已移至新位址或網址不正確。</p>
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#FD7192] hover:bg-[#e05677] text-white font-extrabold rounded-xl text-sm transition-colors border border-[#222222]"
          >
            <ArrowLeft size={16} /> 返回學習資源列表
          </Link>
        </div>
      </div>
    );
  }

  // Is this the featured presentation guide article provided by user HTML layout?
  const isPptGuide = resource.id === 'ppt-guide-101';

  return (
    <div className="bg-[#FAFDFD] min-h-screen py-8 md:py-16 text-[#222222]">
      <div className="max-w-[820px] mx-auto px-4">
        
        {/* Top Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#222222] rounded-xl text-xs sm:text-sm font-extrabold text-[#222222] shadow-xs hover:bg-gray-50 transition-all"
          >
            <ArrowLeft size={16} /> 返回學習資源列表
          </Link>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#222222] rounded-xl text-xs sm:text-sm font-extrabold text-[#222222] shadow-xs hover:bg-gray-50 transition-all"
          >
            <Share2 size={16} /> {copied ? '已複製文章連結！' : '分享文章'}
          </button>
        </div>

        {/* Article Card matching the requested HTML structure and aesthetic */}
        <article className="bg-white rounded-3xl border-2 border-[#222222] p-6 sm:p-10 md:p-14 shadow-[8px_8px_0_#222222] mb-12">
          
          <header className="mb-8">
            <span className="inline-block border-2 border-[#222222] px-3.5 py-1 font-extrabold text-xs sm:text-sm shadow-[3px_3px_0_#222222] bg-[#64EEEF] text-[#222222] mb-4 rounded-lg">
              {resource.category || '學習技巧'}
            </span>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#222222] leading-snug sm:leading-tight mb-6">
              {resource.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-500 border-b border-[#E7E7E7] pb-6 mb-6">
              <span>作者：好試發聲編輯部</span>
              <span>•</span>
              <span>閱讀時間：{resource.readTime}</span>
              <span>•</span>
              <span>標籤：簡報設計、Canva、上台報告、學習歷程</span>
            </div>

            {/* Cover Image */}
            <figure className="my-6 bg-[#FAFDFD] border-2 border-[#222222] p-3 rounded-2xl shadow-[4px_4px_0_#222222]">
              <img
                src={resource.coverImage || "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80"}
                alt={resource.title}
                className="w-full h-auto max-h-[420px] object-cover rounded-xl"
              />
              <figcaption className="text-xs text-gray-500 mt-2 text-center font-bold">
                好試發聲製作專業簡報文章封面
              </figcaption>
            </figure>

            {/* Lead text */}
            {resource.intro && (
              <p className="text-lg sm:text-xl font-bold text-[#222222] leading-relaxed bg-[#64EEEF]/15 p-5 rounded-2xl border-l-4 border-[#FD7192] my-6">
                {resource.intro}
              </p>
            )}
          </header>

          {/* Article Main Body Content */}
          {isPptGuide ? (
            <div className="space-y-8 text-base sm:text-lg leading-loose text-[#222222]">
              
              <section>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#222222] pt-6 pb-2 mb-4 border-t-4 border-[#FD7192]">
                  每次做簡報，都不知道從哪裡開始嗎？
                </h2>
                <p className="mb-4">你是不是也有過這種經驗？</p>
                <p className="mb-4">
                  花了好幾個小時整理內容、找圖片、調整排版，但最後做出來的簡報還是覺得少了點什麼。或者老師上課時一直提醒：「字太小了」、「重點在哪裡？」、「這頁資訊太多了」。
                </p>
                <p className="mb-4">
                  其實，一份好的簡報，不需要很華麗的動畫，也不需要很厲害的設計能力。只要掌握幾個基本原則，就能讓你的內容更容易閱讀，也更容易留下印象。
                </p>
                <p className="mb-4">
                  這篇文章整理了好試發聲「製作專業簡報」工作坊的重點，希望能幫助你在課堂報告、成果發表、學習歷程，甚至未來的大學面試，都能更有自信地呈現自己的想法。
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#222222] pt-6 pb-2 mb-4 border-t-4 border-[#FD7192]">
                  一、配色不用多，重點是舒服
                </h2>
                <p className="mb-4">
                  很多人做簡報時，最容易犯的錯就是把所有喜歡的顏色全部放進去。結果畫面看起來反而很凌亂。
                </p>
                <p className="mb-4">
                  其實，大部分好看的簡報，配色都很簡單。我們推薦三種最容易上手的方法。
                </p>
                <div className="space-y-3 bg-[#FAFDFD] p-5 rounded-2xl border border-[#222222] mb-4 text-base">
                  <p className="font-bold text-[#222222]">
                    方法一｜三色配：<span className="font-medium text-gray-700">選擇一種主色，再搭配兩種互補色。這樣既有變化，也能保持整體一致。</span>
                  </p>
                  <p className="font-bold text-[#222222]">
                    方法二｜單色系：<span className="font-medium text-gray-700">如果不知道怎麼配色，可以直接選一種主要顏色，再利用深淺不同的色階去做變化。</span>
                  </p>
                  <p className="font-bold text-[#222222]">
                    方法三｜中性色：<span className="font-medium text-gray-700">黑色、灰色和白色，本身就是很好的基礎色。再搭配一個重點色，就可以讓重要內容自然跳出來。</span>
                  </p>
                </div>
                <p className="text-sm font-extrabold text-[#222222] bg-[#FCCE02]/30 border border-[#FCCE02] p-3 rounded-xl inline-block">
                  💡 小提醒：很多時候，少一點顏色反而更好看。配色的重點不是「顏色很多」，而是「使用方式一致」。
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#222222] pt-6 pb-2 mb-4 border-t-4 border-[#FD7192]">
                  二、文字越少，觀眾越容易理解
                </h2>
                <p className="mb-4">
                  很多人會把講稿直接貼到簡報裡，結果一整頁都是文字。觀眾不知道要看你，還是看投影片。
                </p>
                <p className="mb-4">
                  簡報真正的目的，不是把所有內容完整放上去，而是幫助大家理解你的重點。
                </p>
                <p className="mb-4">
                  你可以用條列式整理內容、一頁只放一個主要重點、每一句盡量簡短、使用粗體或顏色標示關鍵字，文字太多時就拆成兩頁呈現。
                </p>
                <p className="mb-4 font-bold text-gray-800">
                  你可以把投影片想成「提示觀眾的畫面」，而不是「放完整講稿的文件」。真正的解釋應該由你來說，簡報則負責幫你抓住視線與整理脈絡。
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#222222] pt-6 pb-2 mb-4 border-t-4 border-[#FD7192]">
                  三、字級一定要有層次
                </h2>
                <p className="mb-4">
                  有些簡報的標題和內文一樣大，全部都是相同字級，看起來就會沒有重點。
                </p>
                <p className="mb-4">
                  你可以先替整份簡報建立固定的字級，例如：主標題 40pt 以上、副標題 32pt 左右、內文 24pt 左右。
                </p>
                <p className="mb-4">
                  不同層級之間最好至少相差 8pt，觀眾才能快速看出標題、說明和細節之間的關係。
                </p>
                <p className="mb-4">
                  另外，也要記得考慮實際播放的情境。簡報在自己的電腦螢幕上看起來可能很清楚，但投影到教室前方後，坐在後面的同學可能完全看不到太小的字。
                </p>
                <blockquote className="border-l-4 border-[#FD7192] bg-[#FD7192]/10 p-5 my-6 text-xl font-black text-[#222222] rounded-r-2xl border-y border-r border-[#E7E7E7]">
                  寧願字大一點、內容少一點，也不要把所有資訊擠進同一頁。
                </blockquote>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#222222] pt-6 pb-2 mb-4 border-t-4 border-[#FD7192]">
                  四、選擇容易閱讀的字體
                </h2>
                <p className="mb-4">
                  簡報字體最重要的功能是「讓人看得懂」，而不是展現你找到多少種特別字型。
                </p>
                <p className="mb-4">
                  中文內文建議優先選擇清楚的黑體，例如思源黑體、源樣黑體、源石黑體或台北黑體。它們的筆畫清楚，投影後仍然容易閱讀。
                </p>
                <p className="mb-4">
                  一份簡報通常使用一至兩種字體就足夠了。你可以用較粗的字重做標題，再用一般字重呈現內文，不需要每一頁都換不同字體。
                </p>
                <p className="mb-4">
                  使用不常見字體前，要先確認播放簡報的電腦是否有安裝，否則字體可能被系統自動替換，整份排版也會跟著跑掉。
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#222222] pt-6 pb-2 mb-4 border-t-4 border-[#FD7192]">
                  五、善用顏色和粗體標示重點
                </h2>
                <p className="mb-4">
                  當一段文字中所有內容都長得一樣，觀眾就必須自己慢慢尋找重點。
                </p>
                <p className="mb-4">
                  你可以使用品牌色、粗體、底色或字級差異，幫助觀眾快速抓住關鍵字。但每一頁只需要標示一至兩個主要重點，不要每句話都換顏色。
                </p>
                <p className="mb-4 font-black text-[#FD7192]">
                  如果所有文字都被強調，就等於沒有任何文字真正被強調。
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#222222] pt-6 pb-2 mb-4 border-t-4 border-[#FD7192]">
                  六、留白不是浪費空間
                </h2>
                <p className="mb-4">
                  很多人看到版面空空的，就忍不住一直塞內容。圖片、文字、圖示、裝飾，全部都想放進去。
                </p>
                <p className="mb-4">
                  其實，留白不是浪費。它可以讓畫面有呼吸的空間，也能讓真正重要的資訊更容易被看見。
                </p>
                <p className="mb-4">
                  不要把文字和圖片貼在投影片邊緣；每個區塊之間保留適當距離；一頁不要同時放太多元素；重要內容周圍保留更多空間。
                </p>
                <p className="mb-4">
                  當畫面越乾淨，重點反而越明顯。適度留白也能減少觀眾閱讀時的壓力。
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#222222] pt-6 pb-2 mb-4 border-t-4 border-[#FD7192]">
                  七、圖片不是裝飾，而是幫助理解
                </h2>
                <p className="mb-4">
                  適合的圖片可以增加情境感，也能讓觀眾更容易記住內容。但圖片不應只是為了填滿空白。
                </p>
                <p className="mb-4">
                  選擇圖片時，可以問自己三個問題：這張圖片和內容有關嗎？它能幫助理解，還是只是在分散注意力？圖片畫質足夠嗎？
                </p>
                <p className="mb-4 font-black text-[#222222]">
                  一張有意義的大圖，通常比四張沒有重點的小圖更有效。
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#222222] pt-6 pb-2 mb-4 border-t-4 border-[#FD7192]">
                  八、整份簡報要保持一致
                </h2>
                <p className="mb-4">
                  一致性會直接影響一份簡報看起來是否完整、有質感。
                </p>
                <p className="mb-4">
                  你可以檢查：標題是否都放在相同位置、相同層級的字級是否一致、主色和重點色是否固定、圖片圓角與圖示風格是否一致。
                </p>
                <p className="mb-4">
                  一致不代表每一頁都要完全相同，而是讓觀眾看得出它們屬於同一套設計系統。
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#222222] pt-6 pb-2 mb-4 border-t-4 border-[#FD7192]">
                  九、美感不是天生，而是慢慢培養的
                </h2>
                <p className="mb-4">
                  很多人會說：「我沒有美感。」但其實，美感更像是一種觀察能力。
                </p>
                <p className="mb-4">
                  平常可以多接觸好的設計、多觀察生活中的排版、多收集自己喜歡的作品，也多思考它為什麼吸引你。
                </p>
                <p className="mb-4">
                  你可以在手機、電腦或筆記本裡建立一個靈感收藏區。看到喜歡的海報、簡報、書封或社群貼文時，就先保存下來。
                </p>
                <p className="mb-4">
                  當你累積得越多，未來需要設計時，就比較容易知道自己喜歡什麼，也更容易找到適合的呈現方式。
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#222222] pt-6 pb-2 mb-4 border-t-4 border-[#FD7192]">
                  十、設計能力，是在實戰中累積的
                </h2>
                <p className="mb-4">
                  知道很多技巧，不代表就能立刻做出一份完美的簡報。真正會進步的人，通常都是在一次次練習中慢慢調整。
                </p>
                <p className="mb-4">
                  每一次課堂報告、成果發表、社團分享或比賽，都是很好的練習機會。你可以試著嘗試新的排版方式、參考優秀作品、完成後重新檢查，也請同學或老師提供意見。
                </p>
                <p className="mb-4">
                  不要因為第一次做得不夠理想，就覺得自己不會設計。設計本來就是在不斷嘗試、修正與累積中進步的。
                </p>
              </section>

              <section className="pt-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#222222] pt-6 pb-2 mb-4 border-t-4 border-[#FD7192]">
                  最後，送給正在做簡報的你一句話
                </h2>
                <blockquote className="border-l-4 border-[#FD7192] bg-[#FD7192]/10 p-5 my-6 text-xl font-black text-[#222222] rounded-r-2xl border-y border-r border-[#E7E7E7]">
                  好的簡報，不是看起來最華麗，而是能讓觀眾最容易理解。
                </blockquote>
                <p className="mb-4">
                  當你的設計可以幫助別人快速看懂你的想法，這份簡報就已經成功了一半。
                </p>
                <p className="mb-4">
                  不用急著和別人比較，也不用要求自己第一次就做到完美。從每一次練習中慢慢累積能力，一年後再回頭看，你一定會發現自己的進步。
                </p>
              </section>

              {/* Summary Box */}
              <section className="mt-12 bg-[#64EEEF]/15 border-l-8 border-[#FD7192] p-6 sm:p-8 rounded-r-2xl border-y border-r border-[#E7E7E7]">
                <h2 className="text-xl sm:text-2xl font-black text-[#222222] mb-6 border-0 p-0">
                  今天快速整理
                </h2>
                <ul className="space-y-3 font-bold text-[#222222]">
                  {[
                    '配色不用多，重點是使用方式一致。',
                    '一頁只放一個主要重點，文字不要太多。',
                    '建立固定的標題、說明與內文字級。',
                    '選擇容易閱讀的字體。',
                    '使用顏色和粗體幫助觀眾抓重點。',
                    '適度留白，讓畫面更舒服。',
                    '圖片應該幫助理解，而不是只用來裝飾。',
                    '整份簡報的字體、配色和版型要保持一致。',
                    '美感可以透過觀察與收集慢慢培養。',
                    '真正的進步來自一次次實際練習。'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-base">
                      <span className="text-[#FD7192] font-black">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* CTA Box */}
              <section className="mt-12 border-2 border-[#222222] shadow-[7px_7px_0_#222222] p-8 rounded-2xl text-center bg-white">
                <h2 className="text-2xl font-black text-[#222222] mb-4 border-0 p-0">
                  延伸學習
                </h2>
                <p className="text-base text-gray-700 leading-relaxed mb-6 max-w-xl mx-auto font-medium">
                  如果你對設計、Canva、簡報技巧或學習方法有興趣，歡迎持續關注好試發聲。我們希望透過工作坊與交流活動，陪伴更多高中生探索興趣、培養實用能力，也在學習的路上找到屬於自己的方向。
                </p>
                <a
                  href="https://www.instagram.com/genz.chw/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#FD7192] hover:bg-[#e05677] text-white border border-[#222222] px-6 py-3 rounded-xl font-extrabold text-base transition-transform hover:-translate-y-0.5 shadow-xs"
                >
                  <Instagram size={18} /> 追蹤好試發聲 Instagram
                </a>
              </section>

            </div>
          ) : (
            /* Generic content fallback for other articles */
            <div className="space-y-6 text-base sm:text-lg leading-loose text-gray-800 font-medium whitespace-pre-wrap">
              {resource.content}
            </div>
          )}

          {/* Related Activity link if any */}
          {resource.relatedActivityIds && resource.relatedActivityIds.length > 0 && (
            <div className="mt-12 pt-8 border-t border-[#E7E7E7]">
              <h4 className="text-xs font-extrabold text-[#FD7192] uppercase tracking-wider mb-4">搭配實體活動探索</h4>
              <div className="flex flex-wrap gap-3">
                {activities
                  .filter(a => resource.relatedActivityIds?.includes(a.id))
                  .map(act => (
                    <Link
                      key={act.id}
                      to={`/activities/${act.id}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#64EEEF]/20 text-[#222222] border border-[#222222] rounded-xl text-xs sm:text-sm font-extrabold hover:bg-[#64EEEF]/40 transition-colors"
                    >
                      <ExternalLink size={14} /> {act.title}
                    </Link>
                  ))}
              </div>
            </div>
          )}
        </article>

        {/* Footer Back Link */}
        <div className="text-center mb-16">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-[#222222] rounded-xl text-sm font-extrabold text-[#222222] shadow-xs hover:bg-gray-50 transition-all"
          >
            <ArrowLeft size={16} /> 看更多高中學習資源與文章
          </Link>
        </div>

      </div>
    </div>
  );
}
