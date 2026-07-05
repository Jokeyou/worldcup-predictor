'use client';

import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/', label: '首页', icon: '🏠' },
  { href: '/bracket', label: '淘汰赛对阵', icon: '🏟️' },
  { href: '/live', label: '实时比分', icon: '⚡' },
  { href: '/share', label: '我的预测', icon: '🔮' },
  { href: '/teams', label: '球队分析', icon: '⚽' },
  { href: '/methodology', label: '方法论', icon: '📊' },
];

export function MobileNav() {
  const pathname = usePathname();

  const closeMenu = () => {
    const toggle = document.getElementById('mobile-menu-toggle') as HTMLInputElement;
    if (toggle) toggle.checked = false;
  };

  return (
    <div className="md:hidden">
      <input type="checkbox" id="mobile-menu-toggle" className="peer hidden" />
      <label
        htmlFor="mobile-menu-toggle"
        className="flex flex-col gap-1.5 p-2 cursor-pointer z-50 relative"
        aria-label="Toggle menu"
      >
        <span className="block w-5 h-0.5 bg-slate-300 transition-transform peer-checked:rotate-45 peer-checked:translate-y-1" />
        <span className="block w-5 h-0.5 bg-slate-300 transition-opacity peer-checked:opacity-0" />
        <span className="block w-5 h-0.5 bg-slate-300 transition-transform peer-checked:-rotate-45 peer-checked:-translate-y-3" />
      </label>

      {/* Overlay + dropdown */}
      <div className="fixed inset-0 top-14 bg-[#0A0E17]/95 backdrop-blur-xl hidden peer-checked:block animate-in fade-in">
        <div className="flex flex-col p-6 gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base transition-colors ${
                  isActive
                    ? 'bg-[#FFD700]/10 text-[#FFD700] font-bold'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                <span className="text-xl">{link.icon}</span>
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
