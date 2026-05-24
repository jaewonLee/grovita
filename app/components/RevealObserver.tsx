"use client";

import { useEffect } from "react";

export default function RevealObserver() {
  useEffect(() => {
    const selectors = ".reveal, .reveal-left, .reveal-right, .timeline-item";

    const showAll = () => {
      document.querySelectorAll(selectors).forEach((el) => {
        el.classList.add("visible");
      });
    };

    // Fallback: 3초 후에 안 보이는 요소 모두 강제로 보이게
    const fallback = setTimeout(showAll, 3000);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -5% 0px" }
    );

    const observe = () => {
      document.querySelectorAll(selectors).forEach((el) => {
        observer.observe(el);
      });
    };

    // 초기 실행 + DOM 변화 감지
    observe();
    const mutation = new MutationObserver(observe);
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(fallback);
      observer.disconnect();
      mutation.disconnect();
    };
  }, []);

  return null;
}
