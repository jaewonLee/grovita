"use client";

import { useEffect, useRef } from "react";

const milestones = [
  { year: "2009", quarter: "창업", title: "그로비타 창립", desc: "수족관 전문 브랜드 그로비타(Grovita) 설립. 구피 전용 사료를 첫 제품으로 출시.", icon: "🚀" },
  { year: "2011", quarter: "성장", title: "제품 라인업 확장", desc: "금붕어, 열대어 사료 라인 추가. 수질 관리 제품 시리즈(아쿠아세이프) 론칭.", icon: "📈" },
  { year: "2013", quarter: "확장", title: "전국 유통망 구축", desc: "동부총판 비즈아쿠아와 파트너십 체결. 전국 수족관 전문점 500개소 이상 공급 시작.", icon: "🗺️" },
  { year: "2015", quarter: "혁신", title: "여과 시스템 연구소 설립", desc: "자체 R&D 센터 설립. SP 시리즈 내부 여과기 개발.", icon: "🔬" },
  { year: "2017", quarter: "디지털", title: "온라인 채널 진출", desc: "쿠팡, 네이버 쇼핑 공식 입점. 주요 수족관 전문 쇼핑몰 파트너십 체결.", icon: "💻" },
  { year: "2019", quarter: "품질", title: "ISO 품질 인증 획득", desc: "ISO 9001 품질경영시스템 인증. GMP 기준 생산 시설 구축.", icon: "🏆" },
  { year: "2021", quarter: "글로벌", title: "해외 수출 시작", desc: "동남아시아 및 일본 시장 진출. eBay, G마켓 글로벌을 통한 해외 판매 시작.", icon: "🌏" },
  { year: "2024", quarter: "현재", title: "누적 고객 5만 명 돌파", desc: "200여 종 제품 라인업 구축. 국내 수족관 전문 브랜드 온라인 판매 1위 달성.", icon: "⭐" },
];

export default function History() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".timeline-item").forEach((item, i) => {
              setTimeout(() => item.classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="history" ref={sectionRef} className="py-16 md:py-28 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-5">
        {/* Header */}
        <div className="text-center mb-12 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#CAF0F8] border border-[#00B4D8]/30 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8]" />
            <span className="text-[#0077B6] text-xs font-medium tracking-widest uppercase">Company History</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-[#0B2545] mb-4">
            그로비타의 <span className="gradient-text">발자취</span>
          </h2>
          <p className="text-sm md:text-lg text-gray-600 max-w-xl mx-auto">
            2009년 창립 이후, 끊임없는 혁신과 품질로 국내 수족관 산업을 이끌어왔습니다.
          </p>
        </div>

        {/* Mobile timeline (vertical list) */}
        <div className="md:hidden space-y-4">
          {milestones.map((m, i) => (
            <div key={m.year} className="timeline-item reveal flex gap-4">
              {/* Left: year + line */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00B4D8] to-[#0077B6] flex items-center justify-center text-white text-xs font-black flex-shrink-0 shadow-md">
                  {m.year.slice(2)}
                </div>
                {i < milestones.length - 1 && (
                  <div className="w-0.5 flex-1 bg-gradient-to-b from-[#00B4D8] to-[#CAF0F8] mt-2 min-h-[2rem]" />
                )}
              </div>
              {/* Right: card */}
              <div className="flex-1 pb-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[#0077B6] text-[10px] font-bold px-2 py-0.5 bg-[#E1F5FE] rounded-full">{m.year} · {m.quarter}</span>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{m.icon}</span>
                    <div>
                      <h3 className="text-[#0B2545] font-black text-sm mb-1">{m.title}</h3>
                      <p className="text-gray-500 text-xs leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop timeline (zigzag) */}
        <div className="hidden md:block relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00B4D8] via-[#0077B6] to-[#0B2545] -translate-x-1/2" />
          <div className="space-y-0">
            {milestones.map((m, i) => (
              <div key={m.year} className={`timeline-item reveal relative flex items-center mb-14 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                <div className={`w-5/12 ${i % 2 === 0 ? "pr-10 text-right" : "pl-10"}`}>
                  <div className="group bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-[#00B4D8]/10 hover:-translate-y-1 transition-all duration-300">
                    <div className={`flex items-start gap-3 ${i % 2 === 0 ? "flex-row-reverse" : ""}`}>
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#00B4D8] to-[#0077B6] flex items-center justify-center text-xl flex-shrink-0">
                        {m.icon}
                      </div>
                      <div className={i % 2 === 0 ? "text-right" : ""}>
                        <span className="text-[#0077B6] text-xs font-bold px-2 py-0.5 bg-[#E1F5FE] rounded-full">{m.quarter}</span>
                        <h3 className="text-[#0B2545] font-black text-base mt-1.5 mb-1">{m.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Center node */}
                <div className="w-2/12 flex flex-col items-center z-10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00B4D8] to-[#0077B6] flex items-center justify-center shadow-lg border-4 border-white">
                    <span className="text-white text-xs font-black">{m.year.slice(2)}</span>
                  </div>
                  <div className="text-[#0077B6] font-black text-sm mt-1">{m.year}</div>
                </div>
                <div className="w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
