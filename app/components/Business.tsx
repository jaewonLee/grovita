"use client";

const businesses = [
  {
    icon: "🐠", gradient: "from-[#0077B6] to-[#00B4D8]",
    title: "물고기 사료", subtitle: "Fish Food",
    desc: "구피, 금붕어, 열대어, 플레코 등 어종별 맞춤 사료. 최적의 영양 성분으로 건강하고 선명한 색상을 유지합니다.",
    features: ["구피 전용사료", "금붕어 사료", "열대어 먹이", "감마루스", "플레코 사료"],
  },
  {
    icon: "🌊", gradient: "from-[#006994] to-[#0096C7]",
    title: "수질 관리", subtitle: "Water Treatment",
    desc: "물고기가 살기 좋은 최적의 수질 환경을 만들어 드립니다. 아쿠아세이프 시리즈로 안전하고 건강한 물을 유지하세요.",
    features: ["아쿠아세이프", "탈염소제", "pH 조절제", "수질 안정제", "박테리아 제제"],
  },
  {
    icon: "⚙️", gradient: "from-[#023E8A] to-[#0077B6]",
    title: "여과 시스템", subtitle: "Filtration System",
    desc: "고성능 내부 여과기부터 외부 필터까지. 그로비타의 여과 시스템으로 맑고 깨끗한 수조를 유지하세요.",
    features: ["내부 여과기", "외부 필터", "스폰지 필터", "여과재", "UV 살균기"],
  },
  {
    icon: "🐡", gradient: "from-[#03045E] to-[#0077B6]",
    title: "수족관 용품", subtitle: "Aquarium Accessories",
    desc: "수족관을 아름답게 꾸밀 수 있는 다양한 액세서리. 자갈, 수초, 조명 등 완벽한 수중 환경을 구현합니다.",
    features: ["수초 & 장식", "자갈 & 모래", "수족관 조명", "온도계 & 히터", "공기 펌프"],
  },
];

export default function Business() {
  return (
    <section id="business" className="py-16 md:py-28 bg-[#0B2545] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#00B4D8]/5 blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#0077B6]/10 blur-[60px]" />
      </div>

      <div className="max-w-6xl mx-auto px-5 relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00B4D8]/40 bg-[#00B4D8]/10 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8]" />
            <span className="text-[#90E0EF] text-xs font-medium tracking-widest uppercase">Business Areas</span>
          </div>
          <h2 className="reveal text-3xl md:text-5xl font-black text-white mb-4 delay-100">
            그로비타의 <span className="gradient-text">사업 영역</span>
          </h2>
          <p className="reveal text-sm md:text-lg text-white/60 max-w-xl mx-auto leading-relaxed delay-200">
            수족관 산업 전반에 걸쳐 포괄적인 솔루션을 제공합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {businesses.map((biz, i) => (
            <div key={biz.title} className={`reveal card-hover relative rounded-2xl overflow-hidden border border-white/10 delay-${(i + 1) * 100}`}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
              <div className={`absolute top-0 right-0 w-32 h-32 rounded-full bg-gradient-to-br ${biz.gradient} opacity-10 blur-2xl -translate-y-8 translate-x-8`} />
              <div className="relative p-5 md:p-7">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${biz.gradient} flex items-center justify-center text-2xl shadow-lg flex-shrink-0`}>
                    {biz.icon}
                  </div>
                  <div>
                    <div className="text-[#90E0EF] text-xs font-medium tracking-widest uppercase mb-0.5">{biz.subtitle}</div>
                    <h3 className="text-white font-black text-lg md:text-xl">{biz.title}</h3>
                  </div>
                </div>
                <p className="text-white/60 leading-relaxed mb-4 text-sm">{biz.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {biz.features.map((feature) => (
                    <span key={feature} className="px-2.5 py-1 rounded-full text-xs font-medium text-white/75 border border-white/15 bg-white/5">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-10 md:mt-14 rounded-2xl border border-[#00B4D8]/20 bg-gradient-to-r from-[#00B4D8]/10 to-[#0077B6]/10 p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <h3 className="text-white font-black text-xl md:text-2xl mb-1">도매 & B2B 파트너십 문의</h3>
            <p className="text-white/60 text-sm">수족관 전문점, 펫샵, 도매업체를 위한 특별 공급가를 제공합니다.</p>
          </div>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="w-full md:w-auto flex-shrink-0 px-6 py-3.5 bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white font-bold rounded-full active:scale-95 transition-all duration-300"
          >
            파트너십 문의하기
          </button>
        </div>
      </div>
    </section>
  );
}
