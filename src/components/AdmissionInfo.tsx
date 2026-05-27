import React, { useState } from 'react';
import { FAQ_DATA, SCHEDULE_DATA } from '../data';
import { ArrowRight, Download, GraduationCap, ChevronDown, CheckCircle2, Award, BookOpen, Clock, FileCheck } from 'lucide-react';

interface AdmissionInfoProps {
  onApplyClick: () => void;
  openDownloadModal: () => void;
}

export default function AdmissionInfo({ onApplyClick, openDownloadModal }: AdmissionInfoProps) {
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [selectedPathway, setSelectedPathway] = useState<string>('sin');

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  const pathways = [
    {
      id: 'sin',
      title: '신입학',
      subtitle: '수시 및 정시 모집 안내',
      details: '수능 성적 및 학교 생활 기부 종합 전형을 통해 잠재력을 지닌 신입생을 맞이합니다. 다양한 실기 전형과 면접고사 지원 대기 중.',
      icon: GraduationCap,
      color: 'bg-primary-fixed text-on-primary-fixed',
      tag: '정원 내 1,840명 선발'
    },
    {
      id: 'pyeon',
      title: '편입학',
      subtitle: '일반 및 학사 편입학',
      details: '전적 대학 이수 학점을 바탕으로 무관 교차 지원이 허용되며, 전공 선택의 새로운 문을 실속있게 열어 드립니다.',
      icon: Award,
      color: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
      tag: '공인영어 가산점 지원'
    },
    {
      id: 'graduate',
      title: '대학원',
      subtitle: '석사 및 박사 학위 과정',
      details: '글로벌 석학 교수진과 학술 연구에 최적화된 하이엔드 랩실을 통해 고도의 학술적 깊이와 커리어를 완성하십시오.',
      icon: BookOpen,
      color: 'bg-amber-50 text-amber-800 border border-amber-200',
      tag: '전일제 연구 특전 제공'
    }
  ];

  return (
    <div id="admission-view" className="animate-fadeIn">
      {/* Hero Section */}
      <section id="admission-hero" className="relative w-full h-[520px] md:h-[620px] bg-slate-900 overflow-hidden">
        {/* Navy Gradient Overlay for optimal text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#00234e]/95 via-[#003876]/85 to-transparent z-10"></div>
        
        {/* Hotlinked golden hour student photo as requested */}
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFBO29jN53qcRkWx83DPrLKOzpp0luTLb55QQnZf-way-FpV3ln2HCcD1_FV7Rz9rCspfZ5vIKHLTmfwB_04K6PlQQexLlJ-oCbxLsK-aPSk1FcaWt4qrCnsMWzeyMuF1zI8Sj63MXsuauPb0edcRU2Dq_j86-5dfW7genvNJ_vgLAI7c8TvU0GU_KFFgJOIK_Fau9LeA5P45Pr2JnnQkO2B1QGRPqwStYRHaqg3gzvsS6Se6XLM-BxgXaWwW-5-GpjBiQQFB_5ME"
          alt="청주대학교 캠퍼스 전경"
          className="absolute inset-0 w-full h-full object-cover z-0 object-center hover:scale-105 transition-transform duration-10000 ease-out"
          referrerPolicy="no-referrer"
        />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="max-w-2xl text-left">
            <span className="inline-flex items-center gap-1.5 py-1.5 px-3.5 bg-white/20 text-white rounded font-inter font-semibold text-xs mb-5 border border-white/30 backdrop-blur-xs select-none">
              <Clock className="w-3.5 h-3.5 text-yellow-300" />
              2026학년도 신입생 모집
            </span>
            <h1 className="font-hanken text-4xl sm:text-5xl lg:text-5xl font-bold text-white mb-5 leading-[1.2] tracking-tight">
              당신의 꿈, <br className="hidden md:block" />
              청주대학교에서 시작하세요
            </h1>
            <p className="font-inter text-lg sm:text-xl text-slate-100 mb-9 font-light opacity-95">
              미래를 선도하는 글로벌 인재 양성, 청주대학교가 여러분의 위대한 여정에 가장 든든한 동반자가 되어 드립니다.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                id="hero-apply-btn"
                onClick={onApplyClick}
                className="inline-flex items-center justify-center bg-academic-green text-white px-8 py-4 rounded font-inter font-bold text-[16px] hover:bg-[#007043] transition-colors shadow-lg cursor-pointer active:scale-95 group"
              >
                온라인 원서접수
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                id="hero-download-btn"
                onClick={openDownloadModal}
                className="inline-flex items-center justify-center bg-transparent border border-white text-white px-8 py-4 rounded font-inter font-semibold text-[16px] hover:bg-white/10 transition-colors cursor-pointer active:scale-95 group"
              >
                모집요강 다운로드
                <Download className="w-5 h-5 ml-2 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Admission Pathways section */}
      <section id="pathways-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="font-hanken text-3xl font-bold text-cju-navy mb-4">맞춤형 입학 전형 안내</h2>
          <p className="font-inter text-[16px] text-on-surface-muted max-w-2xl mx-auto">
            지원자의 배경과 잠재력에 적합한 전형을 확인해보세요. 각 전형을 클릭하면 세부 내용을 즉시 확인할 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pathways.map((path) => {
            const isSelected = selectedPathway === path.id;
            const IconComponent = path.icon;
            
            return (
              <button
                key={path.id}
                id={`pathway-card-${path.id}`}
                onClick={() => setSelectedPathway(path.id)}
                className={`text-left p-8 rounded-xl border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-cju-navy shadow-lg shadow-blue-50/10 scale-[1.02]'
                    : 'bg-white hover:bg-slate-50 border-border-subtle shadow-xs'
                } cursor-pointer group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${path.color}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-inter bg-slate-100 text-slate-800 px-2.5 py-1 rounded font-medium">
                      {path.tag}
                    </span>
                  </div>
                  
                  <h3 className="font-hanken text-xl font-bold text-cju-navy mb-2">{path.title}</h3>
                  <p className="font-inter text-sm text-[#008450] font-semibold mb-3">{path.subtitle}</p>
                  <p className="font-inter text-sm text-on-surface-muted leading-relaxed mb-6">{path.details}</p>
                </div>
                
                <div className="pt-4 border-t border-slate-100 flex items-center text-sm font-semibold text-cju-navy group-hover:text-[#008450] transition-colors">
                  <span>자세히 정보 보기</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Detail Panel based on selected pathway */}
        <div className="mt-8 bg-surface-gray border border-border-subtle rounded-xl p-8 animate-fadeIn">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-academic-green"></span>
            <span className="text-sm font-semibold font-inter text-on-surface-muted">
              {selectedPathway === 'sin' ? '신입학' : selectedPathway === 'pyeon' ? '편입학' : '대학원'} 전형 추천 가이드
            </span>
          </div>
          {selectedPathway === 'sin' && (
            <p className="font-inter text-sm leading-relaxed text-slate-700">
              📌 <strong>신입생 모집 주의사항:</strong> 학교 생활 기록부는 온라인 동의 완료 시 입학처에 자동 송부됩니다. 단, 전산 동의가 불가능한 군 및 외국계 고교 출신자는 반드시 우편 기한 내에 아포스티유 요건을 승인받은 오프라인 원본 성적표를 등기로 배송해야 하오니 일정에 유의해 주세요.
            </p>
          )}
          {selectedPathway === 'pyeon' && (
            <p className="font-inter text-sm leading-relaxed text-slate-700">
              📌 <strong>편입생 모집 주의사항:</strong> 전적 대학의 총 취득 성적 증명서(전공 기술 여부 무관) 및 전적 대학 수료 확인서 필수. 70학점 이상 이수한 전문 학사 소지자도 자유롭게 지원 가능하며, 성적 전산 반영 시 공인 외국어 성택이 최고 20% 가산점으로 연계됩니다.
            </p>
          )}
          {selectedPathway === 'graduate' && (
            <p className="font-inter text-sm leading-relaxed text-slate-700">
              📌 <strong>대학원 정원 모집 주의사항:</strong> 학사 또는 석사 학위 취득 예정자만 증빙을 사전 접수하여야 하며, 구술 면접 시 학업 연구 계획서가 주요 평정 요소로 적용되므로 연구 계획서를 미리 완성하여 첨부하시는 것을 유도합니다.
            </p>
          )}
        </div>
      </section>

      {/* Asymmetric layout section: Dates and table */}
      <section id="schedules-section" className="bg-[#F8F9FA] border-y border-border-subtle py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 text-left">
              <h2 className="font-hanken text-3xl font-bold text-cju-navy mb-4">주요 전형 일정</h2>
              <p className="font-inter text-[16px] text-on-surface-muted mb-8 leading-relaxed">
                수험생 여러분이 절대 놓치지 말아야 할 원서 접수, 서류 마감, 최종 합격자 발표 일정을 안내합니다. 정확한 요정은 변경 될 수 있으므로, 최신 모집요강 파일을 참고하시길 적극 추천드립니다.
              </p>
              <button
                id="btn-schedule-calendar"
                onClick={openDownloadModal}
                className="inline-flex items-center justify-center bg-cju-navy text-white px-6 py-3.5 rounded font-inter font-bold text-sm hover:opacity-95 transition-all shadow-md active:scale-95 cursor-pointer"
              >
                모집 일정표 PDF 받기
              </button>
            </div>

            <div className="lg:col-span-7">
              <div id="table-schedule-wrapper" className="bg-white border border-border-subtle rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#f6f3f2] border-b border-border-subtle">
                    <tr>
                      <th className="px-6 py-4.5 font-hanken font-bold text-sm text-cju-navy w-1/4">구분</th>
                      <th className="px-6 py-4.5 font-hanken font-bold text-sm text-cju-navy w-1/2">주요 일정</th>
                      <th className="px-6 py-4.5 font-hanken font-bold text-sm text-cju-navy w-1/4">비고</th>
                    </tr>
                  </thead>
                  <tbody className="font-inter text-sm divide-y divide-slate-100">
                    {SCHEDULE_DATA.map((item) => {
                      const isHot = item.category === '합격자 발표';
                      return (
                        <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className={`px-6 py-5 font-semibold ${isHot ? 'text-cju-navy' : 'text-slate-800'}`}>
                            {item.category}
                          </td>
                          <td className={`px-6 py-5 font-medium ${isHot ? 'text-cju-navy font-bold' : 'text-slate-700'}`}>
                            {item.dates}
                          </td>
                          <td className="px-6 py-5 text-xs text-on-surface-muted font-light leading-snug">
                            {item.note}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Block (Accordion) */}
      <section id="faq-section" className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h2 className="font-hanken text-3xl font-bold text-cju-navy mb-4">입학 관련 자주 묻는 질문</h2>
        <p className="font-inter text-[16px] text-on-surface-muted mb-12">
          예비 청주대 학생과 학부모들이 빈번하게 확인하는 질문들을 한눈에 알아보세요.
        </p>

        <div className="space-y-4 text-left">
          {FAQ_DATA.map((item) => {
            const isExpanded = activeFaq === item.id;
            return (
              <div
                key={item.id}
                className={`border rounded-xl transition-all ${
                  isExpanded ? 'bg-white border-cju-navy shadow-md' : 'bg-white border-border-subtle hover:bg-slate-50'
                }`}
              >
                <button
                  id={`faq-btn-${item.id}`}
                  onClick={() => toggleFaq(item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="font-hanken font-bold text-[#1b1c1c] text-[16px] sm:text-md">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-on-surface-muted transition-transform duration-300 ${
                      isExpanded ? 'rotate-180 text-cju-navy' : ''
                    }`}
                  />
                </button>
                
                {isExpanded && (
                  <div className="px-6 pb-6 text-sm text-on-surface-muted leading-relaxed animate-fadeIn border-t border-slate-50 pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12">
          <button
            onClick={onApplyClick}
            className="inline-flex items-center gap-1.5 px-6 py-3 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg text-sm text-cju-navy font-bold transition-all active:scale-95 cursor-pointer shadow-xs"
          >
            <span>장학 혜택 전체 확인하기</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
