import React, { useState } from 'react';
import { SCHOLARSHIP_DATA } from '../data';
import { ShieldCheck, Award, HeartHandshake, Globe2, Coffee, BookOpen, GraduationCap, ArrowRight, HelpCircle, Info, Sparkles } from 'lucide-react';

export default function CampusLife() {
  // Scholarship Calculator States for rich high-fidelity experience
  const [gpa, setGpa] = useState<string>('3.5');
  const [incomeSegment, setIncomeSegment] = useState<number>(4);
  const [isLocalResident, setIsLocalResident] = useState<boolean>(true);
  const [calculatedScholarship, setCalculatedScholarship] = useState<{
    name: string;
    amount: string;
    reason: string;
    color: string;
  } | null>(null);

  const calculateResult = (e: React.FormEvent) => {
    e.preventDefault();
    const gpaNum = parseFloat(gpa);
    
    if (isNaN(gpaNum) || gpaNum < 0 || gpaNum > 4.5) {
      setCalculatedScholarship({
        name: '오류',
        amount: '0원',
        reason: '평점평균은 0.0 ~ 4.5 사이에 있어야 합니다.',
        color: 'border-red-500 text-red-600 bg-red-50'
      });
      return;
    }

    if (gpaNum >= 4.2) {
      setCalculatedScholarship({
        name: '우암성적 우수 전액 한빛 장학',
        amount: '등록금 전액 (100% 면제)',
        reason: 'GPA 4.2 이상으로 원내 최상위권의 성적 우수 장려 등급에 해당합니다.',
        color: 'border-amber-500 text-amber-700 bg-amber-50'
      });
    } else if (incomeSegment <= 3) {
      setCalculatedScholarship({
        name: '든든복지 평화 장학금',
        amount: '학기당 1,500,000원 선지급',
        reason: '소득구간 3구간 이하 대상자로, 가계 부담 경감을 우대로 지원하는 국가지원 매칭 우암 복지 패키지입니다.',
        color: 'border-blue-500 text-blue-700 bg-blue-50'
      });
    } else if (isLocalResident && gpaNum >= 3.0) {
      setCalculatedScholarship({
        name: '충북 지역 인재 특별 도약 장학',
        amount: '학기당 1,000,000원 감면',
        reason: '충북 지역 내 고교 졸업 및 재학 평점 3.0 이상 유지 우대로 적용되는 실속 특별 인재 지원입니다.',
        color: 'border-emerald-505 text-emerald-700 bg-emerald-50'
      });
    } else if (gpaNum >= 3.5) {
      setCalculatedScholarship({
        name: '단과대학 성적 차등 면제 장학',
        amount: '등록금 50% 감면',
        reason: '평점평균 3.5 이상 취득으로, 학부 상위 15% 내 학업 장려 기준에 등재되었습니다.',
        color: 'border-slate-400 text-slate-800 bg-slate-50'
      });
    } else {
      setCalculatedScholarship({
        name: '상향 지원 / 마일리지 장학 대상',
        amount: '학기당 350,000원 지원',
        reason: '기본 요건 충족. 비교과 및 교내 활동 포인트(우암 마일리지) 누적 시 추가 승급 혜택이 주어집니다.',
        color: 'border-blue-300 text-blue-800 bg-blue-50'
      });
    }
  };

  return (
    <div id="campus-life-view" className="animate-fadeIn">
      {/* Banner */}
      <section className="relative w-full h-[320px] bg-slate-800 overflow-hidden flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-cju-navy/80 to-[#00234e]/50 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200"
          alt="대학 라이프 이미지"
          className="absolute inset-0 w-full h-full object-cover z-0 object-center"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left text-white">
          <h1 className="font-hanken text-4xl font-bold mb-3 tracking-tight">활기찬 캠퍼스 라이프</h1>
          <p className="font-inter text-lg text-slate-100/90 font-light max-w-xl leading-relaxed">
            청주대학교에서 여러분의 꿈과 뜨거운 열정을 펼치세요. 최고급 최신식 복지 시설이 여러분을 기다립니다.
          </p>
        </div>
      </section>

      {/* Welfare Facilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-left mb-12">
          <h2 className="font-hanken text-3xl font-bold text-cju-navy mb-3">학생 복지 시설</h2>
          <p className="font-inter text-[16px] text-on-surface-muted max-w-2xl">
            편안하고 효율적인 대학 생활을 완성하는 청주대학교 시그니처 랜드마크 및 복지 구성을 만나보세요.
          </p>
        </div>

        {/* Feature grid combining images and elegant details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-7 bg-white border border-border-subtle rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-shadow">
            <div className="h-64 overflow-hidden relative">
              <span className="absolute left-4 top-4 bg-cju-navy text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                주거 시설
              </span>
              <img
                src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800"
                alt="dormitory"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-8">
              <h3 className="font-hanken text-xl font-bold text-slate-900 mb-2">프리미엄 기숙사 (우암마을)</h3>
              <p className="font-inter text-sm text-on-surface-muted leading-relaxed mb-4">
                최신 냉난방 설비 및 독립형 지문인식 도어락, 고효율 기가 와이파이가 완비된 프리미엄 생활관입니다. 관내 피트니스 구역, 코인 세탁룸, 24시간 스터디 라운지를 기숙사생 누구나 편리하게 무료로 이용할 수 있습니다.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded">2인 1실 보장</span>
                <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded">식료 정수 관리</span>
                <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded">안전 전담 보안요원 항시 대기</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-border-subtle rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="h-48 overflow-hidden relative">
                <span className="absolute left-4 top-4 bg-academic-green text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                  학습 공간
                </span>
                <img
                  src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800"
                  alt="library"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-hanken text-lg font-bold text-slate-900 mb-2">중앙도서관 (스마트 복합문화)</h3>
                <p className="font-inter text-xs text-on-surface-muted leading-relaxed">
                  멀티 인터랙티브 스터디 월과 모바일 간편 예약을 통한 개인 무선 부스가 결합된 스마트 라이브러리입니다. 풍부한 학술 DB 구독 정보와 전공 도서 자료가 완비되어 학점 고득점 득점에 필수 핵심 거점으로 통합니다.
                </p>
              </div>
            </div>
            <div className="px-6 pb-6 pt-2 border-t border-slate-50 flex items-center justify-between">
              <span className="text-xs text-academic-green font-semibold">스마트 좌석 배정 App 연동</span>
              <span className="text-xs text-on-surface-muted">장서량 100만 권 보유</span>
            </div>
          </div>

        </div>

        {/* Cafe & Food Services + Student clubs */}
        <div id="sub-welfare" className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          
          <div className="bg-slate-50 p-6 rounded-xl border border-border-subtle flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-academic-green shrink-0">
              <Coffee className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-hanken font-bold text-slate-900 mb-1">학생 식당 및 어반 카페</h3>
              <p className="font-inter text-xs text-on-surface-muted leading-relaxed">
                매일 신선한 식재료로 조리되는 가성비 만점 영양 식단을 제공합니다. 교내 커피 숍에서는 청주대 재학생 한정 40% 즉시 학생 할인 제도가 운영되어 커피 한 잔의 여유를 알뜰하게 지켜 드립니다.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-border-subtle flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-cju-navy shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-hanken font-bold text-slate-900 mb-1">동아리 및 자치기구 지원</h3>
              <p className="font-inter text-xs text-on-surface-muted leading-relaxed">
                학술, 댄스, 밴드, 농구, 로봇 등 60여 개의 다채롭고 에너제틱한 동아리가 상시 운영 중입니다. 연중 학생 자치 대축제 및 아이디어 공모전을 지원하기 위해 전용 동아리 스튜디오와 제작 보조금을 교직 차원에서 후원해 드립니다.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Sholarship overview */}
      <section className="bg-slate-50 border-y border-border-subtle py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div id="scholarships-intro" className="lg:col-span-5 text-left">
              <span className="text-xs bg-[#e9ecef] text-[#003876] font-bold px-3 py-1 rounded inline-block mb-4">
                재학생 장학 수혜율 82% 돌파
              </span>
              <h2 className="font-hanken text-3xl font-bold text-cju-navy mb-4">든든한 지원, 장학 제도</h2>
              <p className="font-inter text-sm text-on-surface-muted leading-relaxed mb-6">
                청주대학교는 학생들의 학업 열정을 소중히 여깁니다. 경제적인 어깨 무거움을 덜어 드리고, 학업 성취에만 전념하여 글로벌 명품 엘리트로 성장할 수 있도록 격려하는 특화 장학 제도를 다각적으로 실행합니다.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-academic-green shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="font-inter text-xs text-slate-800 font-semibold">충청 지역 인재 육성 우대 패키지 보유</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <span className="font-inter text-xs text-slate-800 font-semibold">입학 평점 고득점 전액 장수 혜택 승인</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {SCHOLARSHIP_DATA.map((sc, index) => {
                const colors = [
                  'border-l-4 border-amber-500 bg-white',
                  'border-l-4 border-rose-400 bg-white',
                  'border-l-4 border-emerald-400 bg-white'
                ];
                return (
                  <div key={sc.id} className={`p-6 rounded-xl border border-border-subtle shadow-xs ${colors[index]}`}>
                    <div className="flex justify-between items-start">
                      <h3 className="font-hanken text-[16px] font-bold text-cju-navy mb-1.5">{sc.title}</h3>
                      <span className="text-[11px] font-inter bg-slate-100 text-slate-800 px-2 py-0.5 rounded">
                        {sc.id === 'sc-1' ? '성적 우수' : sc.id === 'sc-2' ? '복지 우대' : '학술 지원'}
                      </span>
                    </div>
                    <p className="font-inter text-xs text-on-surface-muted leading-relaxed mb-3">
                      {sc.description}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-slate-800 bg-slate-50 p-2.5 rounded font-medium">
                      <Info className="w-3.5 h-3.5 text-cju-navy shrink-0" />
                      <span>반영 조건: {sc.criteria}</span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Interactive Scholarship Calculator Widget */}
          <div id="scholarship-calc" className="mt-16 bg-white border border-border-subtle rounded-2xl p-8 lg:p-10 shadow-sm max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-amber-500 animate-pulse" />
              <h3 className="font-hanken text-xl font-bold text-slate-900">실시간 장학금 모의 조회 서비스</h3>
            </div>
            
            <p className="font-inter text-xs text-on-surface-muted mb-8 text-left leading-relaxed">
              본인의 학점(GPA), 소득분위 및 충북지역 연계여부를 기입해 보세요. 청주대학교 장학 기금 시뮬레이션 엔진이 현재 조건에서 수혜 가능한 최적의 장학 카테고리를 자동 분석하여 산출해 줍니다.
            </p>

            <form onSubmit={calculateResult} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end text-left">
              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-slate-700 mb-2 font-inter">
                  예상 직전 학점 평점평균 (4.5 만점 기준)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="4.5"
                  value={gpa}
                  onChange={(e) => setGpa(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-250 rounded-lg text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-cju-navy/40 font-inter"
                  required
                />
              </div>

              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-slate-700 mb-2 font-inter">
                  한국장학재단 학자금 지원 소득구간 (1~10분위)
                </label>
                <select
                  value={incomeSegment}
                  onChange={(e) => setIncomeSegment(parseInt(e.target.value))}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-250 rounded-lg text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-cju-navy/40 font-inter"
                >
                  <option value={1}>1분위 (가계 기초/차상위 포함)</option>
                  <option value={3}>3분위 이하 (가계 지원 고도 필요)</option>
                  <option value={5}>5분위 (가계 중위 적절)</option>
                  <option value={8}>8분위 이하 (가계 든든 자녀 승인)</option>
                  <option value={10}>9~10분위 (일반 구간 가구)</option>
                </select>
              </div>

              <div className="md:col-span-2 py-1.5 flex items-center">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isLocalResident}
                    onChange={(e) => setIsLocalResident(e.target.checked)}
                    className="w-4.5 h-4.5 rounded text-cju-navy focus:ring-slate-400 border-slate-300"
                  />
                  <span className="text-xs font-semibold text-slate-700 font-inter">충북 지역 거주 여부</span>
                </label>
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-academic-green text-white py-2.5 rounded-lg text-sm font-bold hover:bg-[#007043] transition-colors shadow-xs active:scale-95 cursor-pointer"
                >
                  분석 시작
                </button>
              </div>
            </form>

            {calculatedScholarship && (
              <div className={`mt-8 p-6 rounded-xl border text-left animate-slideUp ${calculatedScholarship.color}`}>
                <div className="flex items-center gap-2 mb-2 font-bold font-hanken">
                  <span className="w-2 h-2 rounded-full bg-current"></span>
                  <span>매칭 가산 결과: {calculatedScholarship.name}</span>
                </div>
                <div className="font-inter text-lg font-extrabold mb-2 text-slate-900">
                  수혜 혜택: {calculatedScholarship.amount}
                </div>
                <p className="font-inter text-xs text-on-surface-muted leading-relaxed">
                  {calculatedScholarship.reason}
                  <br />
                  <span className="text-[11px] text-slate-500 font-light mt-1 block">
                    * 위 결과는 가상의 시뮬레이션 산출 결과로, 실제 전형 접수 시점에 따라 변동이 있을 수 있으니 최종 결정 시 입학 홍보처로 유선 확인해 주시기 바랍니다.
                  </span>
                </p>
              </div>
            )}

          </div>

        </div>
      </section>
    </div>
  );
}
