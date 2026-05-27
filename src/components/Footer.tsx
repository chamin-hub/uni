import React from 'react';
import { School, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-main" className="bg-[#f0eded] border-t border-[#e5e2e1] w-full mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-[#eae7e7] pb-10">
          <div className="flex flex-col gap-4">
            <div className="font-hanken text-2xl lg:text-3xl font-bold text-cju-navy flex items-center gap-2">
              <School className="w-8 h-8 text-cju-navy stroke-[2]" />
              <span>청주대학교</span>
            </div>
            <p className="font-inter text-sm text-on-surface-muted max-w-md">
              (28503) 충청북도 청주시 청원구 대성로 298 청주대학교
              <br />
              전화: 043-229-8114 / 팩스: 043-229-8000
            </p>
            <p className="font-inter text-xs text-on-surface-muted opacity-80 mt-2">
              © 2026 CHEONGJU UNIVERSITY. ALL RIGHTS RESERVED.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            <a
              href="#"
              className="font-inter text-sm font-semibold text-cju-navy hover:underline transition-colors"
            >
              개인정보처리방침
            </a>
            <span className="text-on-surface-muted opacity-35">|</span>
            <a
              href="#"
              className="font-inter text-sm text-on-surface-muted hover:text-cju-navy hover:underline transition-colors"
            >
              대학정보공시
            </a>
            <span className="text-on-surface-muted opacity-35">|</span>
            <a
              href="#"
              className="font-inter text-sm text-on-surface-muted hover:text-cju-navy hover:underline transition-colors"
            >
              이메일무단수집거부
            </a>
            <span className="text-on-surface-muted opacity-35">|</span>
            <a
              href="#"
              className="font-inter text-sm text-on-surface-muted hover:text-cju-navy hover:underline transition-colors"
            >
              찾아오시는길
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-inter text-xs text-on-surface-muted/70 text-center sm:text-left">
            본 사이트는 청주대학교 입학 안내 데모 페이지입니다. 지원과 관련된 법적 분쟁에 대한 책임은 가상의 플랫폼이므로 유의해 주시기 바랍니다.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 border border-border-subtle rounded-md font-inter text-xs text-on-surface-muted transition-all active:scale-95 cursor-pointer shadow-xs"
            aria-label="맨 위로 가기"
          >
            <span>위로 이동</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
