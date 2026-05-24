"use client";

import { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    { icon: "📍", label: "주소", value: "서울특별시 수족관로 123" },
    { icon: "📞", label: "전화", value: "02-1234-5678" },
    { icon: "📧", label: "이메일", value: "info@grovita.co.kr" },
    { icon: "⏰", label: "운영 시간", value: "평일 09:00 - 18:00" },
  ];

  return (
    <section id="contact" className="py-16 md:py-28 bg-[#0B2545] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-64 h-64 rounded-full bg-[#00B4D8]/5 blur-[80px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-[#0077B6]/8 blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-5 relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00B4D8]/40 bg-[#00B4D8]/10 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8]" />
            <span className="text-[#90E0EF] text-xs font-medium tracking-widest uppercase">Contact Us</span>
          </div>
          <h2 className="reveal text-3xl md:text-5xl font-black text-white mb-4 delay-100">
            무엇이든 <span className="gradient-text">물어보세요</span>
          </h2>
          <p className="reveal text-sm md:text-lg text-white/60 max-w-xl mx-auto delay-200">
            도매 문의, 제품 문의, 파트너십 제안 등 편하게 연락 주세요.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
          <div className="reveal-left">
            <h3 className="text-xl font-black text-white mb-6">연락처 정보</h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 mb-8">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex gap-3 items-start">
                  <div className="w-10 h-10 rounded-xl bg-[#00B4D8]/15 border border-[#00B4D8]/20 flex items-center justify-center text-lg flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-[#90E0EF] text-xs font-medium mb-0.5">{info.label}</div>
                    <div className="text-white text-sm">{info.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-6 border-t border-white/10">
              <div className="text-[#90E0EF] text-xs font-medium mb-3">빠른 링크</div>
              <div className="flex flex-wrap gap-2">
                {["쿠팡 쇼핑몰", "네이버 쇼핑", "제품 카탈로그", "회사 소개"].map((label) => (
                  <button key={label} className="px-3 py-1.5 rounded-full text-xs font-medium text-white/60 border border-white/15 active:scale-95 transition-all duration-200">
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="reveal-right">
            <div className="glass rounded-2xl p-5 md:p-7 border border-white/10">
              <h3 className="text-xl font-black text-white mb-6">문의하기</h3>
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-3">✅</div>
                  <div className="text-white font-black text-lg mb-1">문의가 접수되었습니다!</div>
                  <div className="text-white/60 text-sm">영업일 기준 24시간 내 답변 드리겠습니다.</div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[#90E0EF] text-xs font-medium mb-1.5">이름 *</label>
                      <input type="text" required value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="홍길동"
                        className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#00B4D8]/60 transition-all" />
                    </div>
                    <div>
                      <label className="block text-[#90E0EF] text-xs font-medium mb-1.5">이메일 *</label>
                      <input type="email" required value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="email@example.com"
                        className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#00B4D8]/60 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[#90E0EF] text-xs font-medium mb-1.5">문의 유형</label>
                    <select value={formState.subject} onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:border-[#00B4D8]/60 transition-all appearance-none">
                      <option value="" className="bg-[#0B2545]">문의 유형 선택</option>
                      <option value="wholesale" className="bg-[#0B2545]">도매 / B2B 문의</option>
                      <option value="product" className="bg-[#0B2545]">제품 문의</option>
                      <option value="partnership" className="bg-[#0B2545]">파트너십 제안</option>
                      <option value="as" className="bg-[#0B2545]">A/S 문의</option>
                      <option value="other" className="bg-[#0B2545]">기타</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#90E0EF] text-xs font-medium mb-1.5">문의 내용 *</label>
                    <textarea required value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="문의하실 내용을 적어주세요..." rows={4}
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#00B4D8]/60 transition-all resize-none" />
                  </div>
                  <button type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white font-bold rounded-xl text-base active:scale-[0.98] transition-all duration-200">
                    문의 보내기 →
                  </button>
                  <p className="text-center text-white/30 text-[10px]">개인정보는 문의 답변 목적으로만 사용됩니다.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
