"use client";

const shops = [
  {
    name: "쿠팡", name_en: "COUPANG", logo: "🛒",
    bgGradient: "from-[#FF6B35] to-[#FF3B00]", accentColor: "#FF6B35",
    description: "로켓배송으로 빠르게! 쿠팡에서 그로비타 제품을 만나보세요.",
    benefits: ["로켓배송", "무료 반품", "쿠팡 와우 할인"],
    tagline: "내일 도착 가능", url: "#",
    products: ["구피사료", "아쿠아세이프", "감마루스", "금붕어사료"],
  },
  {
    name: "네이버 쇼핑", name_en: "NAVER SHOPPING", logo: "🛍️",
    bgGradient: "from-[#03C75A] to-[#00A049]", accentColor: "#03C75A",
    description: "네이버 페이로 편리하게! 네이버 쇼핑에서 그로비타를 경험하세요.",
    benefits: ["네이버 포인트 적립", "안전한 결제", "리뷰 확인 가능"],
    tagline: "최저가 보장", url: "#",
    products: ["SP-500 여과기", "스폰지 필터", "수질 안정제", "에어 펌프"],
  },
];

const partnerShops = [
  { name: "세진수족관", emoji: "🐟", desc: "국내 최대" },
  { name: "피알피쉬", emoji: "🐠", desc: "고객만족 1위" },
  { name: "물뭉", emoji: "🌊", desc: "도매 전문" },
  { name: "비즈아쿠아", emoji: "🏪", desc: "동부총판" },
  { name: "수초랑", emoji: "🌿", desc: "수초 전문" },
  { name: "아쿠아마켓", emoji: "🛒", desc: "수족관 전문" },
];

export default function Shopping() {
  return (
    <section id="shopping" className="py-16 md:py-28 bg-[#F8FBFF] overflow-hidden">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-10 md:mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#CAF0F8] border border-[#00B4D8]/30 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8]" />
            <span className="text-[#0077B6] text-xs font-medium tracking-widest uppercase">Online Shopping</span>
          </div>
          <h2 className="reveal text-3xl md:text-5xl font-black text-[#0B2545] mb-4 delay-100">
            지금 바로 <span className="gradient-text">구매하기</span>
          </h2>
          <p className="reveal text-sm md:text-lg text-gray-600 max-w-xl mx-auto delay-200">
            그로비타 공식 판매 채널에서 정품을 구매하세요.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-10 md:mb-14">
          {shops.map((shop, i) => (
            <div key={shop.name} className={`reveal card-hover bg-white rounded-2xl overflow-hidden border-2 shadow-sm delay-${(i + 1) * 100}`}
              style={{ borderColor: `${shop.accentColor}30` }}>
              <div className={`bg-gradient-to-r ${shop.bgGradient} p-6 md:p-8 text-white relative overflow-hidden`}>
                <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/10" />
                <div className="relative">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-4xl">{shop.logo}</div>
                    <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full border border-white/30">{shop.tagline}</span>
                  </div>
                  <div className="text-white/70 text-[10px] font-bold tracking-[0.2em] mb-0.5">{shop.name_en}</div>
                  <h3 className="text-xl font-black">{shop.name}</h3>
                  <p className="text-white/80 mt-1.5 text-xs md:text-sm">{shop.description}</p>
                </div>
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-2 mb-4">
                  {shop.benefits.map((b) => (
                    <span key={b} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                      <span className="text-green-500">✓</span>{b}
                    </span>
                  ))}
                </div>
                <div className="mb-4">
                  <div className="text-xs font-medium text-gray-400 mb-1.5">주요 판매 제품</div>
                  <div className="flex flex-wrap gap-1.5">
                    {shop.products.map((p) => (
                      <span key={p} className="px-2.5 py-1 rounded-lg text-xs" style={{ backgroundColor: `${shop.accentColor}15`, color: shop.accentColor }}>{p}</span>
                    ))}
                  </div>
                </div>
                <a href={shop.url} target="_blank" rel="noopener noreferrer"
                  className="block w-full py-3.5 rounded-xl text-center font-bold text-white text-base active:scale-95 transition-all duration-200"
                  style={{ background: `linear-gradient(135deg, ${shop.accentColor}, ${shop.accentColor}CC)`, boxShadow: `0 4px 20px ${shop.accentColor}40` }}>
                  {shop.name} 바로가기 →
                </a>
                <p className="text-center text-[10px] text-gray-400 mt-2">* 공식 판매 채널로 이동합니다</p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal">
          <div className="text-center mb-6">
            <h3 className="text-xl md:text-2xl font-black text-[#0B2545] mb-1">전국 파트너 쇼핑몰</h3>
            <p className="text-gray-500 text-xs md:text-sm">공식 파트너 수족관 전문점에서도 구매 가능합니다.</p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {partnerShops.map((shop) => (
              <div key={shop.name} className="card-hover bg-white rounded-xl p-3 border border-gray-100 shadow-sm text-center">
                <div className="text-2xl mb-1.5">{shop.emoji}</div>
                <div className="text-[#0B2545] font-bold text-xs mb-0.5 leading-tight">{shop.name}</div>
                <div className="text-gray-400 text-[10px]">{shop.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal mt-8 p-4 rounded-xl bg-[#E1F5FE] border border-[#0077B6]/20 flex gap-3">
          <div className="text-[#0077B6] text-lg flex-shrink-0">ℹ️</div>
          <p className="text-[#0B2545] text-xs md:text-sm">
            <strong>정품 구매 안내:</strong> 그로비타 공식 쇼핑몰 및 인증 파트너에서만 구매하시면 정품과 품질 보증을 받으실 수 있습니다.
          </p>
        </div>
      </div>
    </section>
  );
}
