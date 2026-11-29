import React, { useState } from 'react';
import {
  BookOpen,
  Building2,
  Home,
  Menu,
  Mic,
  PhoneCall,
  Settings,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { DASHBOARD_STRINGS } from '../data/dashboardStrings';
import { UI_STRINGS } from '../data/uiStrings';
import type { LanguageCode } from '../types/emergency';

export type AppScreen =
  | 'home'
  | 'voice'
  | 'first_aid'
  | 'hospitals'
  | 'responders'
  | 'contacts'
  | 'settings'
  | 'admin';

interface NavigationShellProps {
  activeScreen: AppScreen;
  language: LanguageCode;
  isOnline: boolean;
  isAdminUser: boolean;
  onNavigate: (screen: AppScreen) => void;
  onOpenEmergencyCall: () => void;
  children: React.ReactNode;
}

export const NavigationShell: React.FC<NavigationShellProps> = ({
  activeScreen,
  language,
  isOnline,
  isAdminUser,
  onNavigate,
  onOpenEmergencyCall,
  children,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const t = UI_STRINGS[language];
  const d = DASHBOARD_STRINGS[language].nav;

  const primaryDesktopLinks: Array<{ id: AppScreen; label: string }> = [
    { id: 'home', label: t.home },
    { id: 'voice', label: t.voiceAssistant },
    { id: 'first_aid', label: t.firstAidGuides },
    { id: 'hospitals', label: t.nearbyHospitals },
    { id: 'responders', label: t.verifiedResponders },
  ];

  const secondaryLinks: Array<{ id: AppScreen; label: string; icon: React.ReactNode }> = [
    { id: 'contacts', label: t.emergencyContacts, icon: <Users className="w-5 h-5" /> },
    { id: 'settings', label: t.settings, icon: <Settings className="w-5 h-5" /> },
    {
      id: 'admin',
      label: isAdminUser ? `${t.adminDashboard} ${d.signedInSuffix}` : t.adminDashboard,
      icon: <ShieldCheck className="w-5 h-5" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-6">
          {/* Zone 1: Single text brand wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 flex items-center gap-2 min-h-[44px]"
          >
            <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="#DC2626" />
              <rect x="13" y="7" width="6" height="18" rx="1.5" fill="#FFFFFF" />
              <rect x="7" y="13" width="18" height="6" rx="1.5" fill="#FFFFFF" />
            </svg>
            <span>{t.appName}</span>
          </button>

          {/* Zone 2: 5 concise single-line text nav links on desktop */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-600" aria-label="Primary">
            {primaryDesktopLinks.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    isActive
                      ? 'text-slate-900 font-semibold border-red-600'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenEmergencyCall}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold whitespace-nowrap shrink-0 flex items-center gap-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>112 / 108</span>
            </button>
          </div>
        </div>
      </header>

      {/* Secondary Utility Strip */}
      <div className="bg-slate-100 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-slate-700 font-medium truncate">
            <span>{isOnline ? t.onlineLabel : t.offlineLabel}</span>
          </div>
          <div className="hidden sm:flex items-center gap-5 text-slate-700 shrink-0">
            {secondaryLinks.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => onNavigate(sec.id)}
                className={`whitespace-nowrap shrink-0 hover:text-slate-950 transition-colors ${
                  activeScreen === sec.id ? 'font-bold text-teal-800 underline underline-offset-4' : ''
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-5 pb-24 lg:pb-10">
        {children}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200"
      >
        <div className="grid grid-cols-5 h-16">
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onNavigate('home');
            }}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              activeScreen === 'home' ? 'text-red-700 font-bold' : 'text-slate-600'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="truncate max-w-[68px]">{t.home}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onNavigate('voice');
            }}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              activeScreen === 'voice' ? 'text-red-700 font-bold' : 'text-slate-600'
            }`}
          >
            <Mic className="w-5 h-5" />
            <span className="truncate max-w-[68px]">{d.voiceShort}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onNavigate('first_aid');
            }}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              activeScreen === 'first_aid' ? 'text-red-700 font-bold' : 'text-slate-600'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="truncate max-w-[68px]">{d.firstAidShort}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onNavigate('hospitals');
            }}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              activeScreen === 'hospitals' ? 'text-red-700 font-bold' : 'text-slate-600'
            }`}
          >
            <Building2 className="w-5 h-5" />
            <span className="truncate max-w-[68px]">{d.hospitalsShort}</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              ['responders', 'contacts', 'settings', 'admin'].includes(activeScreen) || drawerOpen
                ? 'text-teal-800 font-bold'
                : 'text-slate-600'
            }`}
          >
            <Menu className="w-5 h-5" />
            <span className="truncate max-w-[68px]">{d.more}</span>
          </button>
        </div>
      </nav>

      {/* Mobile More Sheet */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-slate-950/50 flex items-end" onClick={() => setDrawerOpen(false)}>
          <div
            className="w-full bg-white rounded-t-3xl p-6 space-y-3 border-t border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <span className="text-base font-bold text-slate-900">{d.moreOptions}</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={d.closeMenu}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onNavigate('responders');
              }}
              className="w-full min-h-[52px] px-4 rounded-xl border border-slate-200 flex items-center gap-3 text-left font-semibold text-slate-900 hover:bg-slate-50"
            >
              <UserCheck className="w-5 h-5 text-teal-700" />
              <span>{t.verifiedResponders}</span>
            </button>
            {secondaryLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onNavigate(item.id);
                }}
                className="w-full min-h-[52px] px-4 rounded-xl border border-slate-200 flex items-center gap-3 text-left font-semibold text-slate-900 hover:bg-slate-50"
              >
                <span className="text-slate-700">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
