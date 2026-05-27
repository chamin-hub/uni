import React, { useState } from 'react';
import { TabState } from '../types';
import { Search, Menu, X, School } from 'lucide-react';

interface HeaderProps {
  activeTab: TabState;
  setActiveTab: (tab: TabState) => void;
  onSearchToggle: () => void;
  onApplyClick: () => void;
}

export default function Header({ activeTab, setActiveTab, onSearchToggle, onApplyClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'admission' as TabState, label: '입학안내' },
    { id: 'campus' as TabState, label: '캠퍼스라이프' },
    { id: 'college' as TabState, label: '대학소개·학과' }
  ];

  const handleTabSelect = (tab: TabState) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header id="top-navbar" className="sticky top-0 z-50 w-full bg-white border-b border-border-subtle shadow-xs backdrop-blur-md bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo - Styled strictly according to Cheongju University's clean, modern display typography */}
        <button
          id="btn-logo"
          onClick={() => setActiveTab('admission')}
          className="flex items-center gap-2 font-hanken text-2xl lg:text-3xl font-bold text-cju-navy hover:opacity-90 transition-opacity active:scale-95 cursor-pointer text-left"
        >
          <School className="w-8 h-8 text-cju-navy stroke-[2.25]" />
          <span className="tracking-tight">청주대학교</span>
        </button>

        {/* Navigation Links - Centered Web Menu */}
        <nav id="web-nav" className="hidden md:flex space-x-10 h-full items-center">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleTabSelect(item.id)}
                className={`flex flex-col justify-center h-20 px-2 font-hanken font-semibold text-[16px] transition-all relative border-b-2 ${
                  isActive
                    ? 'text-cju-navy border-cju-navy font-bold'
                    : 'text-on-surface-muted border-transparent hover:text-cju-navy'
                } cursor-pointer`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Global Action Utility Buttons */}
        <div id="nav-actions" className="flex items-center space-x-4">
          <button
            id="btn-search-nav"
            onClick={onSearchToggle}
            className="p-2 text-on-surface-muted hover:text-cju-navy hover:bg-surface-gray rounded-full transition-all cursor-pointer"
            aria-label="통합 검색"
          >
            <Search className="w-5 h-5" />
          </button>
          
          <button
            id="btn-apply-nav"
            onClick={onApplyClick}
            className="hidden md:inline-flex items-center justify-center bg-academic-green text-white px-5 py-2.5 rounded font-inter font-medium text-sm hover:bg-[#007043] transition-colors shadow-sm cursor-pointer active:scale-95"
          >
            온라인 지원
          </button>
          
          {/* Mobile Hamburguer Menu Trigger */}
          <button
            id="btn-mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-on-surface-muted hover:text-cju-navy rounded-full transition-all cursor-pointer"
            aria-label="주메뉴 열기"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="md:hidden border-t border-border-subtle bg-white w-full animate-fadeIn absolute left-0 top-[80px]">
          <div className="px-4 py-6 space-y-4 shadow-lg">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => handleTabSelect(item.id)}
                  className={`block w-full text-left py-3 px-4 rounded-lg font-hanken font-semibold text-lg ${
                    isActive
                      ? 'bg-surface-gray text-cju-navy font-bold border-l-4 border-cju-navy'
                      : 'text-on-surface-muted hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 border-t border-border-subtle flex flex-col gap-3">
              <button
                id="btn-apply-mobile"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onApplyClick();
                }}
                className="w-full text-center py-3 bg-academic-green text-white rounded-lg font-inter font-bold hover:bg-[#007043]"
              >
                온라인 지원하기
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
