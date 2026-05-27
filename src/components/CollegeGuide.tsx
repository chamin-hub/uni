import React, { useState } from 'react';
import { DEPARTMENT_DATA } from '../data';
import { DepartmentItem } from '../types';
import { Search, MapPin, Phone, GraduationCap, X, Star, Bookmark, BookOpen, UserCheck, Check } from 'lucide-react';

export default function CollegeGuide() {
  const [selectedCollege, setSelectedCollege] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDept, setSelectedDept] = useState<DepartmentItem | null>(null);
  
  // Bookmarked department list to track interactive favorite state
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  const handleBookmarkToggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card detail modal
    if (bookmarks.includes(id)) {
      setBookmarks(bookmarks.filter(bId => bId !== id));
    } else {
      setBookmarks([...bookmarks, id]);
    }
  };

  const collegesList = [
    { id: 'all', label: '전체보기' },
    { id: '비즈니스대학', label: '비즈니스대학' },
    { id: '인문사회대학', label: '인문사회대학' },
    { id: '공과대학', label: '공과대학' },
    { id: '예술대학', label: '예술대학' }
  ];

  // Filtering logic
  const filteredDepartments = DEPARTMENT_DATA.filter(dept => {
    const matchesCollege = selectedCollege === 'all' || dept.college === selectedCollege;
    const matchesSearch = dept.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          dept.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dept.careers.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCollege && matchesSearch;
  });

  return (
    <div id="college-guide-view" className="animate-fadeIn">
      {/* Decorative Hero Block mirroring Cheongju campus courtyard */}
      <section className="relative bg-slate-50 py-16 border-b border-border-subtle overflow-hidden">
        {/* Radial subtle grid decor */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#003876 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <div className="max-w-2xl text-left">
            <h1 className="font-hanken text-3xl sm:text-4xl font-bold text-cju-navy mb-4">
              미래를 선도하는 창의적 인재 양성
            </h1>
            <p className="font-inter text-md sm:text-lg text-on-surface-muted mb-8 leading-relaxed">
              청주대학교의 다양한 단과대학과 학과를 탐색하고, 여러분의 소중한 꿈을 거침없이 펼칠 수 있는 최적의 진로 로드맵을 찾아보세요. 전통과 현대 혁신이 공존하는 아름다운 배움의 터전이 준비되어 있습니다.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-1.5 rounded">
                ✔ 4대 영역 핵심 융합 클러스터 추진
              </span>
              <span className="text-xs font-semibold bg-blue-50 text-cju-navy border border-blue-105 px-3 py-1.5 rounded">
                ✔ 평점 책임 전담 지도교수제 보장
              </span>
            </div>
          </div>

          {/* Majestic Courtyard Hotlinked container */}
          <div className="w-full max-w-md bg-white rounded-xl border border-border-subtle shadow-xs items-center justify-center relative overflow-hidden group shrink-0 h-64">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHQLuhadoOa-KetCNxxFy8bIBk2dNvzeKUDt-3tRsjAGxbxcBOt4wcXBuSQLv6ciEgE8qZck5PKLUAQ46yMU7bRqiRRpyk339RR2jtGwXZwoOoNgM0imzofdbdwJSS1mjeEIiwIcKfIe1Jh_xzKyJXSdhY5DCbEp9vjsbTZyI67gVAXSCE61BLglyV0TDWm75BnLqQULt5bdB95JLBBZ47HKJsa_KJiNbST1OinRRbL5GgaLq7Kcqh_F3ZxYJbNy9MRwx0qRSNNbQ"
              alt="청주대학교 전경"
              className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700 object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cju-navy/80 to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white text-left">
              <p className="font-hanken text-lg font-bold">도전하는 지성</p>
              <p className="font-inter text-xs text-slate-250 opacity-85">Challenge & Innovation</p>
            </div>
          </div>

        </div>
      </section>

      {/* Directory Selector and live filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Bookmarked Tray - Shows up only when user bookmarked majors */}
        {bookmarks.length > 0 && (
          <div id="bookmark-tray" className="mb-12 bg-blue-50/50 border border-blue-100 rounded-xl p-6 text-left animate-slideUp">
            <div className="flex items-center gap-2 mb-3 text-cju-navy font-bold">
              <Bookmark className="w-5 h-5 fill-current" />
              <span className="font-hanken text-md">내가 관심 가중 학과 ({bookmarks.length})</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {bookmarks.map(bId => {
                const deptObj = DEPARTMENT_DATA.find(d => d.id === bId);
                if (!deptObj) return null;
                return (
                  <button
                    key={bId}
                    onClick={() => setSelectedDept(deptObj)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-blue-200 hover:border-cju-navy rounded-lg text-xs font-semibold text-cju-navy shadow-xs transition-colors"
                  >
                    <span>{deptObj.name}</span>
                    <span className="text-[10px] text-slate-400 font-normal">({deptObj.college})</span>
                  </button>
                );
              })}
              <button
                onClick={() => setBookmarks([])}
                className="text-xs text-slate-500 hover:text-red-500 underline ml-2 cursor-pointer self-center"
              >
                비우기
              </button>
            </div>
          </div>
        )}

        {/* Filters and search box combined */}
        <div id="college-filters" className="flex flex-col gap-6 mb-12">
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-border-subtle pb-6 text-left">
            <div>
              <h2 className="font-hanken text-2xl font-bold text-slate-900 mb-1">단과대학 필터</h2>
              <p className="font-inter text-xs text-on-surface-muted">카테고리 탭과 검색을 활용하여 핵심 학과를 색인해 보세요.</p>
            </div>
            
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                placeholder="학과명, 진로 또는 키워드 검색..."
                value={searchQuery}
                aria-label="학과 검색"
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-cju-navy/40 font-inter"
              />
              <Search className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-xs text-slate-400 hover:text-slate-600"
                >
                  지우기
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {collegesList.map((col) => {
              const isActive = selectedCollege === col.id;
              return (
                <button
                  key={col.id}
                  id={`college-filter-${col.id}`}
                  onClick={() => setSelectedCollege(col.id)}
                  className={`px-4.5 py-2.5 rounded-full font-hanken font-semibold text-sm transition-all cursor-pointer ${
                    isActive
                      ? 'bg-cju-navy text-white shadow-xs'
                      : 'bg-white border border-slate-205 text-on-surface-muted hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {col.label}
                </button>
              );
            })}
          </div>

        </div>

        {/* Catalog Grid */}
        <div id="catalog-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          
          {filteredDepartments.map((dept) => {
            const isBookmarked = bookmarks.includes(dept.id);
            return (
              <div
                key={dept.id}
                id={`dept-card-${dept.id}`}
                onClick={() => setSelectedDept(dept)}
                className="bg-white border border-border-subtle rounded-xl p-6 cursor-pointer flex flex-col justify-between hover:shadow-lg hover:border-cju-navy hover:-translate-y-1 transition-all duration-300 group relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded font-semibold font-inter">
                      {dept.college}
                    </span>
                    
                    <button
                      onClick={(e) => handleBookmarkToggle(dept.id, e)}
                      className={`p-1.5 rounded-full hover:bg-slate-100 transition-colors ${
                        isBookmarked ? 'text-amber-500' : 'text-slate-300 hover:text-slate-500'
                      }`}
                      title={isBookmarked ? '관심 해제' : '관심 등록'}
                    >
                      <Star className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <h3 className="font-hanken text-lg font-bold text-slate-900 mb-2.5 group-hover:text-cju-navy transition-colors">
                    {dept.name}
                  </h3>
                  <p className="font-inter text-xs text-on-surface-muted leading-relaxed line-clamp-3 mb-6">
                    {dept.description}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4 mt-auto">
                  <p className="font-inter text-[11px] text-[#008450] font-bold mb-2 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-emerald-500 inline-block"></span>
                    주요 졸업 진로
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {dept.careers.slice(0, 3).map((job, idx) => (
                      <span key={idx} className="text-[10px] text-slate-700 bg-slate-100 px-2 py-0.5 rounded font-inter">
                        {job}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

        </div>

        {/* Empty state if search returns zero matches */}
        {filteredDepartments.length === 0 && (
          <div className="py-24 text-center border border-dashed border-slate-250 rounded-2xl bg-white max-w-md mx-auto">
            <Bookmark className="w-12 h-12 text-slate-350 mx-auto mb-4" />
            <p className="font-hanken text-lg font-bold text-slate-800">해당 학과 정보가 없습니다.</p>
            <p className="font-inter text-xs text-on-surface-muted mt-1">지정 단과대학 또는 검색어 명칭을 다른 단어로 변경해 보세요.</p>
            <button
              onClick={() => { setSelectedCollege('all'); setSearchQuery(''); }}
              className="mt-6 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-755 rounded-lg text-xs font-semibold font-inter cursor-pointer"
            >
              전체 초기화하기
            </button>
          </div>
        )}

      </section>

      {/* College Guide Detailed Modal Dialog */}
      {selectedDept && (
        <div id="dept-modal" className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs select-none">
          <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-slideUp text-left" onClick={(e) => e.stopPropagation()}>
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-cju-navy to-[#00234e] text-white p-6 relative">
              <button
                onClick={() => setSelectedDept(null)}
                className="absolute right-4 top-4 p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="창 닫기"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="text-xs bg-white/20 select-none py-1 px-3 text-white rounded font-medium inline-block mb-2">
                {selectedDept.college}
              </div>
              <h2 className="font-hanken text-2xl font-bold">{selectedDept.name}</h2>
            </div>

            {/* Modal Body */}
            <div className="p-8 max-h-[75vh] overflow-y-auto space-y-6">
              
              <div>
                <h3 className="font-hanken text-sm font-bold text-slate-900 border-l-4 border-cju-navy pl-2 mb-2 flex items-center justify-between">
                  <span>전공 상세 소개</span>
                  <button
                    onClick={(e) => handleBookmarkToggle(selectedDept.id, e)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 border border-border-subtle hover:border-cju-navy rounded text-xs text-on-surface-muted font-bold"
                  >
                    {bookmarks.includes(selectedDept.id) ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>내 관심 학과 등재 완료</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5 text-slate-300" />
                        <span>내 관심 학과로 추가</span>
                      </>
                    )}
                  </button>
                </h3>
                <p className="font-inter text-xs text-on-surface-muted leading-relaxed">
                  {selectedDept.introduction}
                </p>
                <p className="font-inter text-xs text-slate-500 leading-relaxed mt-2 italic">
                  * {selectedDept.description}
                </p>
              </div>

              <div>
                <h3 className="font-hanken text-sm font-bold text-slate-900 border-l-4 border-cju-navy pl-2 mb-2">핵심 4개년 커리큘럼 로드맵</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedDept.curriculum.map((item, idx) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-start gap-2">
                      <BookOpen className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="font-inter text-xs text-slate-800">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-hanken text-sm font-bold text-slate-900 border-l-4 border-cju-navy pl-2 mb-2">추천 진출 직업 경로</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedDept.careers.map((job, idx) => (
                    <span key={idx} className="text-xs text-cju-navy bg-blue-50 border border-blue-100 font-semibold px-3 py-1.5 rounded-lg font-inter">
                      {job}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 text-xs text-on-surface-muted">
                <div className="flex items-center gap-1.5 font-medium text-slate-850">
                  <Phone className="w-4 h-4 text-cju-navy" />
                  <span>{selectedDept.contact}</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium text-slate-850">
                  <MapPin className="w-4 h-4 text-cju-navy" />
                  <span>실습실: 학부동 연구관 내 전용 세미나룸 완비</span>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 p-4 border-t border-border-subtle flex justify-end">
              <button
                onClick={() => setSelectedDept(null)}
                className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-750 text-sm font-bold rounded-lg font-inter cursor-pointer"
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
