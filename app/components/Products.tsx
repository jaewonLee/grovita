"use client";

import { useState } from "react";

const categories = ["전체", "사료", "수질관리", "여과기", "용품"];

const products = [
  { id: 1, category: "사료", name: "구피 전용 사료", subtitle: "Guppy Fish Feed", volume: "50g / 65g / 250ml", desc: "구피의 성장과 색상 발현에 최적화된 프리미엄 사료", emoji: "🐠", badge: "베스트셀러", badgeColor: "bg-orange-500", color: "#00B4D8", bg: "from-[#E0F7FA] to-[#B2EBF2]" },
  { id: 2, category: "사료", name: "금붕어 사료", subtitle: "Goldfish Food", volume: "100g / 250g", desc: "금붕어 전용 영양 균형 사료. 소화 흡수율을 높인 특수 배합", emoji: "🐡", badge: "인기", badgeColor: "bg-[#0077B6]", color: "#0077B6", bg: "from-[#E3F2FD] to-[#BBDEFB]" },
  { id: 3, category: "사료", name: "감마루스", subtitle: "Gammarus", volume: "30g / 70g", desc: "건조 새우를 원료로 한 천연 보충 먹이. 단백질과 칼슘이 풍부", emoji: "🦐", badge: "자연 원료", badgeColor: "bg-green-500", color: "#4CAF50", bg: "from-[#E8F5E9] to-[#C8E6C9]" },
  { id: 4, category: "수질관리", name: "아쿠아세이프", subtitle: "AquaSafe", volume: "100ml / 250ml / 500ml", desc: "수돗물의 염소와 중금속을 제거하여 물고기에게 안전한 환경 조성", emoji: "💧", badge: "필수품", badgeColor: "bg-blue-500", color: "#1565C0", bg: "from-[#E8EAF6] to-[#C5CAE9]" },
  { id: 5, category: "수질관리", name: "수질 안정제", subtitle: "Water Stabilizer", volume: "250ml / 1L", desc: "pH, KH 등 수질 파라미터를 안정적으로 유지시키는 컨디셔너", emoji: "🧪", badge: "전문가 추천", badgeColor: "bg-purple-500", color: "#7B1FA2", bg: "from-[#F3E5F5] to-[#E1BEE7]" },
  { id: 6, category: "여과기", name: "SP-500 내부 여과기", subtitle: "Internal Filter", volume: "소형~대형 수조용", desc: "조용하고 강력한 내부 여과기. 설치가 쉽고 유지보수가 간편", emoji: "⚙️", badge: "신제품", badgeColor: "bg-red-500", color: "#C62828", bg: "from-[#FFEBEE] to-[#FFCDD2]" },
  { id: 7, category: "여과기", name: "스폰지 여과기", subtitle: "Sponge Filter", volume: "S / M / L", desc: "생물학적 여과에 탁월한 스폰지 필터. 치어 사육에 특히 적합", emoji: "🫧", badge: "인기", badgeColor: "bg-[#0077B6]", color: "#0077B6", bg: "from-[#E1F5FE] to-[#B3E5FC]" },
  { id: 8, category: "용품", name: "수족관 에어 펌프", subtitle: "Air Pump", volume: "1구 / 2구 / 4구", desc: "저소음 설계의 고성능 에어 펌프. 산소 공급과 수류 형성에 필수", emoji: "💨", badge: "저소음", badgeColor: "bg-teal-500", color: "#00695C", bg: "from-[#E0F2F1] to-[#B2DFDB]" },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("전체");
  const filtered = activeCategory === "전체" ? products : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-16 md:py-28 bg-[#F8FBFF] overflow-hidden">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-10 md:mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#CAF0F8] border border-[#00B4D8]/30 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8]" />
            <span className="text-[#0077B6] text-xs font-medium tracking-widest uppercase">Products</span>
          </div>
          <h2 className="reveal text-3xl md:text-5xl font-black text-[#0B2545] mb-4 delay-100">
            그로비타 <span className="gradient-text">대표 제품</span>
          </h2>
          <p className="reveal text-sm md:text-lg text-gray-600 max-w-xl mx-auto delay-200">
            200여 종의 제품 중 가장 사랑받는 베스트 제품들을 만나보세요.
          </p>
        </div>

        {/* Category filter - 가로 스크롤 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 -mx-5 px-5" style={{ scrollbarWidth: "none" }}>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white shadow-lg"
                  : "bg-white text-gray-600 border border-gray-200"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
          {filtered.map((product, i) => (
            <div key={product.id} className={`reveal card-hover bg-white rounded-xl md:rounded-2xl overflow-hidden border border-gray-100 shadow-sm delay-${Math.min((i + 1) * 100, 500)}`}>
              <div className={`relative bg-gradient-to-br ${product.bg} p-5 md:p-8 flex items-center justify-center`}>
                <div className="text-4xl md:text-6xl animate-float">{product.emoji}</div>
                <span className={`absolute top-2 right-2 ${product.badgeColor} text-white text-[10px] font-bold px-2 py-0.5 rounded-full`}>
                  {product.badge}
                </span>
              </div>
              <div className="p-3 md:p-5">
                <div className="text-[10px] md:text-xs font-medium text-gray-400 mb-0.5">{product.subtitle}</div>
                <h3 className="text-[#0B2545] font-black text-sm md:text-base mb-0.5 leading-tight">{product.name}</h3>
                <div className="text-[#0077B6] text-[10px] md:text-xs font-medium mb-2">{product.volume}</div>
                <p className="text-gray-500 text-[11px] leading-relaxed mb-3 hidden sm:block">{product.desc}</p>
                <button
                  onClick={() => document.getElementById("shopping")?.scrollIntoView({ behavior: "smooth" })}
                  className="w-full py-2 rounded-lg md:rounded-xl text-xs md:text-sm font-bold transition-all duration-200 active:scale-95 border-2"
                  style={{ borderColor: product.color, color: product.color }}
                  onMouseEnter={(e) => { const b = e.currentTarget; b.style.backgroundColor = product.color; b.style.color = "white"; }}
                  onMouseLeave={(e) => { const b = e.currentTarget; b.style.backgroundColor = "transparent"; b.style.color = product.color; }}
                >
                  구매하기
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal text-center mt-10">
          <button
            onClick={() => document.getElementById("shopping")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B2545] text-white font-bold rounded-full active:scale-95 transition-all duration-300">
            전체 제품 보기
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12M12 6l4 4-4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
