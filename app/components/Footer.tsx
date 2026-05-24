import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050F1F] text-white">
      <div className="max-w-6xl mx-auto px-5 py-10 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4">
              <Image
                src="/grovita-logo.svg"
                alt="그로비타 Grovita"
                width={120}
                height={36}
                className="h-8 w-auto brightness-0 invert opacity-80"
              />
            </div>
            <p className="text-white/40 text-xs leading-relaxed">
              수족관과 물고기의 세계를 더 풍요롭게. 최고 품질의 수족관 전문 제품을 공급합니다.
            </p>
          </div>

          {[
            { title: "회사정보", items: ["회사소개", "연혁", "사업영역", "파트너십"] },
            { title: "제품", items: ["물고기 사료", "수질관리", "여과 시스템", "수족관 용품"] },
            { title: "쇼핑몰", items: ["쿠팡 바로가기", "네이버 쇼핑", "세진수족관", "피알피쉬"] },
          ].map((col) => (
            <div key={col.title}>
              <div className="text-white font-bold text-sm mb-3">{col.title}</div>
              <ul className="space-y-2">
                {col.items.map((item) => (
                  <li key={item}>
                    <button className="text-white/40 text-xs hover:text-[#00B4D8] transition-colors duration-200 text-left active:scale-95">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-5 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-white/30 text-[10px] text-center sm:text-left">
            © {currentYear} Grovita Co., Ltd. All rights reserved.
          </div>
          <div className="flex gap-4">
            {["개인정보처리방침", "이용약관"].map((item) => (
              <button key={item} className="text-white/30 text-[10px] hover:text-white/60 transition-colors duration-200">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
