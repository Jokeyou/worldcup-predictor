'use client';

import { usePathname } from 'next/navigation';
import { MobileNav } from '@/components/MobileNav';

const NAV_LINKS = [
  { href: '/', label: '首页', icon: '🏠' },
  { href: '/bracket', label: '淘汰赛对阵', icon: '🏟️' },
  { href: '/live', label: '实时比分', icon: '⚡' },
  { href: '/share', label: '我的预测', icon: '🔮' },
  { href: '/teams', label: '球队分析', icon: '⚽' },
  { href: '/methodology', label: '方法论', icon: '📊' },
];

export function AppNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#0A0E17]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 font-bold text-lg shrink-0">
          <span className="text-2xl">🏆</span>
          <span className="hidden sm:inline bg-gradient-to-r from-[#FFD700] to-[#00E599] bg-clip-text text-transparent">
            AI 世界杯预测
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1 text-sm">
          {NAV_LINKS.map(link => {
            const isActive = pathname === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#FFD700]/10 text-[#FFD700] font-semibold'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Mobile */}
        <MobileNav />
      </div>
    </nav>
  );
}
