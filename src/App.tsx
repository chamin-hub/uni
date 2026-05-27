import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AdmissionInfo from './components/AdmissionInfo';
import CampusLife from './components/CampusLife';
import CollegeGuide from './components/CollegeGuide';
import { TabState, DepartmentItem } from './types';
import { DEPARTMENT_DATA } from './data';
import { X, CheckCircle, Search, HelpCircle, Download, FileText, Send, Bookmark, Calendar } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabState>('admission');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  
  // Search state
  const [globalQuery, setGlobalQuery] = useState('');
  
  // Online Application form states
  const [applicantName, setApplicantName] = useState('');
  const [selectedMajor, setSelectedMajor] = useState(DEPARTMENT_DATA[0].name);
  const [highSchool, setHighSchool] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicationSuccess, setApplicationSuccess] = useState(false);
  const [receiptCode, setReceiptCode] = useState('');

  // Handle virtual application submissions
  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !highSchool || !applicantPhone) {
      alert('모든 필수 항목을 기입해 주시기 바랍니다.');
      return;
    }

    // Generate simulated high-fidelity receipt voucher ID
    const randomHex = Math.floor(1000 + Math.random() * 9000);
    const code = `CJU-2026-${randomHex}`;
    setReceiptCode(code);
    setApplicationSuccess(true);
  };

  // Reset Application form
  const handleResetApplication = () => {
    setApplicantName('');
    setSelectedMajor(DEPARTMENT_DATA[0].name);
    setHighSchool('');
    setApplicantPhone('');
    setApplicationSuccess(false);
    setIsApplyModalOpen(false);
  };

  // Handle Prospectus mock download
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const startProspectusDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      setDownloadSuccess(true);
    }, 1500);
  };

  // Filter departments for global search sidebar
  const searchResults = globalQuery
    ? DEPARTMENT_DATA.filter(d => 
        d.name.includes(globalQuery) || 
        d.description.includes(globalQuery) ||
        d.college.includes(globalQuery)
      )
    : [];

  return (
    <div className="min-h-screen bg-background-warm text-on-surface-dark flex flex-col font-inter">
      
      {/* Top Main Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSearchToggle={() => setIsSearchOpen(true)}
        onApplyClick={() => setIsApplyModalOpen(true)}
      />

      {/* Primary Context Router Container */}
      <main className="flex-grow transition-opacity">
        {activeTab === 'admission' && (
          <AdmissionInfo
            onApplyClick={() => setIsApplyModalOpen(true)}
            openDownloadModal={() => setIsDownloadModalOpen(true)}
          />
        )}
        {activeTab === 'campus' && (
          <CampusLife />
        )}
        {activeTab === 'college' && (
          <CollegeGuide />
        )}
      </main>

      {/* Global Academic Footer */}
      <Footer />

      {/* Search Overlay Sidebar */}
      {isSearchOpen && (
        <div id="search-sidebar-overlay" className="fixed inset-0 bg-black/50 z-50 flex justify-end animate-fadeIn">
          <div className="w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col justify-between text-left">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-border-subtle mb-6">
                <h2 className="font-hanken text-lg font-bold text-cju-navy flex items-center gap-1.5">
                  <Search className="w-5 h-5" />
                  <span>학과 실시간 검색</span>
                </h2>
                <button
                  onClick={() => { setIsSearchOpen(false); setGlobalQuery(''); }}
                  className="p-1 rounded-full hover:bg-slate-150-gray text-slate-450 hover:text-slate-800"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="relative mb-6">
                <input
                  type="text"
                  placeholder="단과대명 또는 학과를 검색하세요... (예: 소프트웨어)"
                  value={globalQuery}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-hidden focus:ring-cju-navy/30"
                  autoFocus
                />
              </div>

              {globalQuery ? (
                <div className="space-y-4 overflow-y-auto max-h-[60vh] pr-2">
                  <p className="text-xs text-on-surface-muted font-bold">검색 결과 ({searchResults.length}건)</p>
                  {searchResults.map(dept => (
                    <button
                      key={dept.id}
                      onClick={() => {
                        setActiveTab('college');
                        setIsSearchOpen(false);
                      }}
                      className="block w-full text-left p-4 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-205 transition-colors cursor-pointer"
                    >
                      <span className="text-[10px] bg-slate-200 text-slate-800 font-semibold px-2 py-0.5 rounded mr-2 inline-block">
                        {dept.college}
                      </span>
                      <h4 className="font-hanken text-sm font-bold text-slate-900 mt-1">{dept.name}</h4>
                      <p className="font-inter text-xs text-on-surface-muted mt-1 leading-relaxed line-clamp-2">
                        {dept.description}
                      </p>
                    </button>
                  ))}
                  {searchResults.length === 0 && (
                    <p className="text-xs text-on-surface-muted text-center pt-8">일치하는 학과가 없습니다.</p>
                  )}
                </div>
              ) : (
                <div className="text-left space-y-4 text-xs text-on-surface-muted">
                  <p className="font-bold text-slate-800">💡 자주 검색하는 빠른 키워드</p>
                  <div className="flex flex-wrap gap-2">
                    {['경영학과', '소프트웨어', '영화영상', '장학금', '기숙사'].map(keyword => (
                      <button
                        key={keyword}
                        onClick={() => setGlobalQuery(keyword)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-md text-slate-700 cursor-pointer text-left"
                      >
                        #{keyword}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-border-subtle pt-4 text-xs text-on-surface-muted">
              궁금증이 해결되지 않으셨나요? <b className="text-cju-navy hover:underline cursor-pointer">입학 Q&A 전용 데스크(043-229-8114)</b>로 문의하시면 친절히 안내하겠습니다.
            </div>
          </div>
        </div>
      )}

      {/* Online Application Form Modal and Receipt Voucher system */}
      {isApplyModalOpen && (
        <div id="apply-modal" className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs select-none">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-slideUp text-left" onClick={(e) => e.stopPropagation()}>
            
            <div className="bg-gradient-to-r from-[#00234e] to-cju-navy text-white p-6 relative">
              <button
                onClick={() => handleResetApplication()}
                className="absolute right-4 top-4 p-2 text-white/85 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="창 닫기"
              >
                <X className="w-6 h-6" />
              </button>
              <h2 className="font-hanken text-xl font-bold flex items-center gap-1.5">
                <FileText className="w-5.5 h-5.5" />
                <span>2026학년도 수시·정시 온라인 모의 원서접수</span>
              </h2>
              <p className="text-xs text-white/80 mt-1 font-inter">간단한 기입만으로 실시간 수험생 수혜 접증 서류를 교부해 드립니다.</p>
            </div>

            {!applicationSuccess ? (
              <form onSubmit={handleApplySubmit} className="p-8 space-y-5">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 font-inter">수험생 성명 (필수)</label>
                  <input
                    type="text"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="홍길동"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:ring-cju-navy/40 focus:outline-hidden"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 font-inter">출신 고등학교명 (필수)</label>
                  <input
                    type="text"
                    value={highSchool}
                    aria-label="출신 고등학교 입력"
                    onChange={(e) => setHighSchool(e.target.value)}
                    placeholder="인터넷 과학고등학교"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:ring-cju-navy/40 focus:outline-hidden"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 font-inter">지원 희망 학과 (필수)</label>
                  <select
                    value={selectedMajor}
                    aria-label="지원 희망 학과 단과대 선택"
                    onChange={(e) => setSelectedMajor(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:ring-cju-navy/40 focus:outline-hidden font-inter"
                  >
                    {DEPARTMENT_DATA.map(dept => (
                      <option key={dept.id} value={dept.name}>{dept.name} ({dept.college})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 font-inter">연락처 전화번호 (필수)</label>
                  <input
                    type="tel"
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    placeholder="010-1234-5678"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:ring-cju-navy/40 focus:outline-hidden"
                    required
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-start gap-2 text-xs text-on-surface-muted italic leading-relaxed">
                  <HelpCircle className="w-5 h-5 text-cju-navy shrink-0" />
                  <span>
                    온라인 지원서 전산 제출 시 귀하가 기입한 고교 서류 전형 요건 정보 수렴 및 동의 하에 분석 전형 데이터용으로 수집 및 보존됩니다.
                  </span>
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => handleResetApplication()}
                    className="px-4 py-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-academic-green hover:bg-[#007043] text-white text-sm font-bold rounded-lg cursor-pointer"
                  >
                    원서 제출 및 수험표 받기
                  </button>
                </div>
              </form>
            ) : (
              /* Receipt Voucher design */
              <div className="p-8 space-y-6 text-center animate-fadeIn">
                <div className="mx-auto w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-academic-green">
                  <CheckCircle className="w-6 h-6" />
                </div>
                
                <div>
                  <h3 className="font-hanken text-lg font-bold text-slate-900">모의 지원 접수가 완료되었습니다!</h3>
                  <p className="font-inter text-xs text-on-surface-muted mt-1">귀하의 학업을 진심으로 격려하며 성공을 응원합니다.</p>
                </div>

                {/* Substantive Receipt Box */}
                <div className="bg-[#fcf9f8] border-2 border-dashed border-cju-navy/30 rounded-xl p-6 relative overflow-hidden text-left space-y-3 font-inter text-xs">
                  {/* Decorative stamp watermark */}
                  <div className="absolute right-4 bottom-4 w-16 h-16 border-4 border-slate-300 rounded-full flex items-center justify-center font-bold text-[10px] text-slate-400 select-none rotate-12">
                    청대 입학처
                  </div>

                  <div className="flex justify-between border-b border-slate-100 pb-2 mb-2 font-bold text-cju-navy">
                    <span>수험 명부 전표</span>
                    <span>No. {receiptCode}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-y-1">
                    <span className="text-on-surface-muted">수험생명:</span>
                    <span className="col-span-2 font-bold text-slate-900">{applicantName} 귀하</span>
                    
                    <span className="text-on-surface-muted">출신고교:</span>
                    <span className="col-span-2 font-semibold text-slate-800">{highSchool}</span>

                    <span className="text-on-surface-muted font-semibold">지망학과:</span>
                    <span className="col-span-2 font-bold text-slate-950 underline decoration-academic-green decoration-2">{selectedMajor}</span>

                    <span className="text-on-surface-muted">접수 일시:</span>
                    <span className="col-span-2 text-slate-600">2026학년도 수시 마감 기한 전 완료</span>
                  </div>

                  <p className="text-[10px] text-slate-500 font-light pt-2 leading-relaxed">
                    * 위 가상 수험표는 학업 동기 유발 및 맞춤 전공 매칭에 대한 임시 접증 서류에 해당합니다. 실 수수 원서는 가을 고사 접수처를 이용해 주세요.
                  </p>
                </div>

                <div className="flex justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      alert('영수증 인쇄 화면을 호출합니다. 본 원서는 정상 보관 처리 되었습니다.');
                    }}
                    className="px-4 py-2 border border-[#9b7e51] hover:bg-amber-50/50 text-[#9b7e51] text-xs font-bold rounded-lg cursor-pointer flex items-center gap-1"
                  >
                    <Download className="w-4 h-4" />
                    <span>영수 보관함 저장</span>
                  </button>
                  <button
                    onClick={() => handleResetApplication()}
                    className="px-5 py-2 bg-cju-navy text-white text-xs font-bold rounded-lg hover:opacity-95 cursor-pointer"
                  >
                    창 닫기
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Prospectus download modal */}
      {isDownloadModalOpen && (
        <div id="download-modal" className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs select-none">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-slideUp text-left" onClick={(e) => e.stopPropagation()}>
            
            <div className="bg-gradient-to-r from-cju-navy to-[#00234e] text-white p-5 flex justify-between items-center">
              <h3 className="font-hanken text-md font-bold flex items-center gap-1.5">
                <Download className="w-4.5 h-4.5" />
                <span>모집요강 다운로드 센터</span>
              </h3>
              <button
                onClick={() => { setIsDownloadModalOpen(false); setDownloadSuccess(false); }}
                className="text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="font-inter text-xs text-on-surface-muted leading-relaxed">
                2026학년도 청주대학교 신입학/편입학 및 장학금 혜택을 수록한 공식 한빛 PDF 브로슈어 패키지(총 4.5MB) 조합 출력을 시작합니다.
              </p>

              <div className="border border-slate-100 p-4 rounded-lg bg-slate-50 flex items-center gap-3">
                <FileText className="w-8 h-8 text-[#ba1a1a]" />
                <div className="font-inter text-xs">
                  <p className="font-bold text-slate-800">2026_CJU_Admissions.pdf</p>
                  <p className="text-slate-500">배포 일자: 2026-05-27 • 4.5MB</p>
                </div>
              </div>

              {isDownloading ? (
                <div className="space-y-2">
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-[#008450] h-full rounded-full animate-[progress_1.5s_ease-in-out_infinite]" style={{ width: '65%' }}></div>
                  </div>
                  <p className="text-[10px] text-center text-on-surface-muted font-inter">보안 패키지 조립 및 다운로드 수신 대기 중...</p>
                </div>
              ) : downloadSuccess ? (
                <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100 text-center text-xs text-emerald-800 font-bold flex items-center justify-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>다운로드가 안정적으로 인쇄되었습니다!</span>
                </div>
              ) : (
                <button
                  onClick={startProspectusDownload}
                  className="w-full bg-cju-navy text-white py-3 rounded-lg text-xs font-bold hover:opacity-95 transition-all cursor-pointer shadow-xs"
                >
                  브로슈어 세트 무료 받기
                </button>
              )}
            </div>

            <div className="bg-slate-50 p-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => { setIsDownloadModalOpen(false); setDownloadSuccess(false); }}
                className="px-4 py-2 bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-300"
              >
                닫기
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
