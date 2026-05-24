"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const bubblesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = bubblesRef.current;
    if (!container) return;

    const createBubble = () => {
      const bubble = document.createElement("div");
      const size = Math.random() * 10 + 4;
      const left = Math.random() * 100;
      const duration = Math.random() * 6 + 6;
      const delay = Math.random() * 4;

      bubble.style.cssText = `
        position: absolute;
        bottom: -20px;
        left: ${left}%;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(144, 224, 239, ${Math.random() * 0.4 + 0.1});
        border: 1px solid rgba(144, 224, 239, 0.4);
        animation: bubble ${duration}s ease-in ${delay}s infinite;
        pointer-events: none;
      `;

      container.appendChild(bubble);
      setTimeout(() => bubble.remove(), (duration + delay) * 1000 * 3);
    };

    const interval = setInterval(createBubble, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 ocean-bg" />

      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 md:w-96 md:h-96 rounded-full bg-[#00B4D8] blur-[80px] md:blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 md:w-80 md:h-80 rounded-full bg-[#0077B6] blur-[60px] md:blur-[100px] animate-float-delay" />
      </div>

      {/* Waves */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
        <svg className="w-[200%] animate-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ height: "80px" }}>
          <path d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z" fill="rgba(255,255,255,0.05)" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <div className="h-10 md:h-16 bg-white" style={{ clipPath: "ellipse(55% 100% at 50% 100%)" }} />
      </div>

      <div ref={bubblesRef} className="absolute inset-0 overflow-hidden pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-5 text-center pt-24 pb-16">
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-6 border border-[#00B4D8]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8] animate-pulse" />
            <span className="text-[#90E0EF] text-xs font-medium tracking-widest uppercase">
              수족관 전문 기업
            </span>
          </div>
        </div>

        <div className="animate-fade-in-up flex justify-center mb-6" style={{ animationDelay: "0.2s" }}>
          <Image
            src="/grovita-logo.svg"
            alt="그로비타 Grovita"
            width={280}
            height={84}
            className="h-20 md:h-28 w-auto brightness-0 invert"
            priority
          />
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <p className="text-sm md:text-xl text-white/70 max-w-xl mx-auto leading-relaxed mb-10 px-2">
            수족관과 물고기의 세계를 더 풍요롭게.
            <br />
            최고 품질의 사료와 수족관 용품으로
            <br className="md:hidden" /> 당신의 소중한 물고기를 지킵니다.
          </p>
        </div>

        <div className="animate-fade-in-up flex flex-col sm:flex-row gap-3 justify-center px-4" style={{ animationDelay: "0.6s" }}>
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="px-7 py-3.5 bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white font-bold rounded-full text-base hover:shadow-2xl hover:shadow-[#00B4D8]/40 active:scale-95 transition-all duration-300"
          >
            회사 소개 보기
          </button>
          <button
            onClick={() => document.getElementById("shopping")?.scrollIntoView({ behavior: "smooth" })}
            className="px-7 py-3.5 glass border border-white/30 text-white font-bold rounded-full text-base active:scale-95 transition-all duration-300"
          >
            쇼핑몰 바로가기 →
          </button>
        </div>

        {/* Stats */}
        <div className="animate-fade-in-up mt-14 grid grid-cols-3 gap-4 max-w-sm mx-auto" style={{ animationDelay: "0.8s" }}>
          {[
            { num: "200+", label: "제품 라인업" },
            { num: "15+", label: "사업 연도" },
            { num: "50K+", label: "만족 고객" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-4xl font-black gradient-text mb-1">{stat.num}</div>
              <div className="text-white/60 text-xs">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-20 md:bottom-28 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 rounded-full border-2 border-white/40 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-white/60 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
