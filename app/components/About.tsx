"use client";

const values = [
  { icon: "🔬", title: "혁신적인 연구", desc: "지속적인 R&D 투자로 물고기의 건강과 성장에 최적화된 제품을 개발합니다." },
  { icon: "🌊", title: "자연 친화", desc: "자연 생태계를 모방한 원료와 성분으로 물고기의 자연스러운 환경을 조성합니다." },
  { icon: "✅", title: "품질 보증", desc: "엄격한 품질 관리 시스템으로 안전하고 신뢰할 수 있는 제품을 제공합니다." },
  { icon: "💚", title: "지속 가능성", desc: "환경을 생각하는 친환경 패키징과 생산 공정으로 미래를 지켜갑니다." },
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-28 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <div className="text-center mb-12 md:mb-20">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#CAF0F8] border border-[#00B4D8]/30 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8]" />
            <span className="text-[#0077B6] text-xs font-medium tracking-widest uppercase">About Us</span>
          </div>
          <h2 className="reveal text-3xl md:text-5xl font-black text-[#0B2545] mb-4 delay-100">
            수족관의 모든 것,{" "}
            <span className="gradient-text">그로비타</span>
          </h2>
          <p className="reveal text-sm md:text-lg text-gray-600 max-w-xl mx-auto leading-relaxed delay-200">
            그로비타(Grovita)는 물고기와 수족관을 사랑하는 전문가들이 모여 설립한 수족관 전문 기업입니다.
          </p>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-10 items-center mb-14 md:mb-24">
          {/* Aquarium illustration */}
          <div className="reveal-left relative">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0B2545] via-[#134074] to-[#1D6A96]" style={{ aspectRatio: "4/3" }}>
              <div className="absolute inset-0">
                <div className="absolute bottom-0 left-0 right-0 h-3/4 bg-gradient-to-t from-[#0077B6]/40 to-transparent" />
                {[20, 40, 60, 75].map((left, i) => (
                  <div key={i} className="absolute bottom-8 rounded-full border border-white/30"
                    style={{ left: `${left}%`, width: `${8 + i * 4}px`, height: `${8 + i * 4}px`,
                      background: "rgba(144,224,239,0.15)", animation: `bubble ${4 + i}s ease-in ${i * 0.8}s infinite` }} />
                ))}
                <div className="absolute top-1/3 left-1/4 animate-float">
                  <svg width="90" height="55" viewBox="0 0 100 60" fill="none">
                    <ellipse cx="55" cy="30" rx="38" ry="20" fill="#00B4D8" opacity="0.9" />
                    <polygon points="10,15 30,30 10,45" fill="#00B4D8" opacity="0.9" />
                    <ellipse cx="75" cy="24" rx="6" ry="6" fill="#0B2545" />
                    <circle cx="77" cy="23" r="2.5" fill="white" />
                  </svg>
                </div>
                <div className="absolute top-1/2 right-1/4 animate-float-delay">
                  <svg width="60" height="40" viewBox="0 0 70 45" fill="none">
                    <ellipse cx="38" cy="23" rx="26" ry="14" fill="#90E0EF" opacity="0.8" />
                    <polygon points="5,10 22,23 5,36" fill="#90E0EF" opacity="0.8" />
                    <ellipse cx="53" cy="18" rx="4" ry="4" fill="#0B2545" />
                  </svg>
                </div>
                <div className="absolute bottom-2 left-8 flex gap-2">
                  <div className="w-7 h-4 rounded-full bg-gray-500/60" />
                  <div className="w-5 h-3 rounded-full bg-gray-400/60" />
                  <div className="w-9 h-5 rounded-full bg-gray-600/60" />
                </div>
              </div>
              <div className="absolute inset-3 rounded-xl border-2 border-white/10 pointer-events-none" />
            </div>
            <div className="absolute -bottom-5 -right-3 md:-bottom-6 md:-right-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B4D8] to-[#0077B6] flex items-center justify-center text-xl">🏆</div>
                <div>
                  <div className="text-[#0B2545] font-black text-sm leading-none">국내 최고</div>
                  <div className="text-gray-500 text-xs mt-0.5">수족관 전문 브랜드</div>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="reveal-right space-y-5 mt-6 lg:mt-0">
            <h3 className="text-xl md:text-3xl font-black text-[#0B2545] leading-tight">
              물고기와 함께하는 더 나은 삶을 위해
              <br />
              <span className="gradient-text">끊임없이 연구하고 혁신합니다</span>
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              그로비타는 수족관 산업의 발전과 함께 성장해온 전문 브랜드입니다.
              구피, 금붕어, 열대어 등 다양한 어종을 위한 전용 사료부터 수질을
              최적화하는 컨디셔너, 고성능 여과 시스템까지 모든 제품을 연구하고 공급합니다.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { label: "설립", value: "2009년" },
                { label: "본사", value: "서울특별시" },
                { label: "제품 수", value: "200종+" },
                { label: "유통 채널", value: "전국 도매망" },
              ].map((item) => (
                <div key={item.label} className="bg-[#F0F9FF] rounded-xl p-3 border border-[#00B4D8]/20">
                  <div className="text-[#0077B6] text-xs font-medium mb-0.5">{item.label}</div>
                  <div className="text-[#0B2545] font-black text-base">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {values.map((v, i) => (
            <div key={v.title} className={`reveal card-hover bg-gradient-to-br from-[#F0F9FF] to-white rounded-2xl p-4 md:p-6 border border-[#00B4D8]/15 shadow-sm delay-${(i + 1) * 100}`}>
              <div className="text-3xl mb-3">{v.icon}</div>
              <h4 className="text-[#0B2545] font-bold text-sm md:text-base mb-1.5">{v.title}</h4>
              <p className="text-gray-500 text-xs leading-relaxed hidden sm:block">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
