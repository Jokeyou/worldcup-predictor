import type { Metadata } from 'next';
import './globals.css';
import { MobileNav } from '@/components/MobileNav';
import { StructuredData } from '@/components/StructuredData';

export const metadata: Metadata = {
  metadataBase: new URL('https://worldcup-ai-predictor.vercel.app'),
  title: {
    default: '🏆 World Cup 2026 AI Predictor — 蒙特卡洛模拟 × AI 预测',
    template: '%s — World Cup 2026 AI Predictor',
  },
  description:
    'AI 深度学习 + 20,000 次蒙特卡洛模拟，实时预测 2026 世界杯冠军、淘汰赛对阵、每场比赛胜负概率。Elo × Dixon-Coles Poisson × AI 战术分析。',
  keywords: [
    '世界杯', '2026', 'AI预测', '蒙特卡洛模拟', '淘汰赛对阵',
    '冠军预测', '足球分析', 'Elo评分', 'Poisson模型', 'World Cup',
  ],
  authors: [{ name: 'World Cup AI Predictor' }],
  openGraph: {
    title: '🏆 World Cup 2026 AI Predictor — AI 预测世界杯冠军',
    description:
      '20,000 次蒙特卡洛模拟 × AI 深度分析，实时预测世界杯冠军、淘汰赛路径、每场比赛胜负概率。',
    url: 'https://worldcup-ai-predictor.vercel.app',
    siteName: 'World Cup 2026 AI Predictor',
    locale: 'zh_CN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '🏆 World Cup 2026 AI Predictor',
    description: 'AI × 蒙特卡洛预测世界杯冠军',
  },
  alternates: {
    languages: {
      'zh-CN': '/',
      'en': '/',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full flex flex-col bg-[#0A0E17] text-slate-100">
        <StructuredData />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

// ============================================================
// Responsive Navbar with hamburger menu
// ============================================================

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#0A0E17]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 font-bold text-lg shrink-0">
          <span className="text-2xl">🏆</span>
          <span className="hidden sm:inline bg-gradient-to-r from-[#FFD700] to-[#00E599] bg-clip-text text-transparent">
            AI 世界杯预测
          </span>
          <span className="sm:hidden bg-gradient-to-r from-[#FFD700] to-[#00E599] bg-clip-text text-transparent text-sm">
            预测
          </span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1 text-sm">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                link.highlight
                  ? 'bg-[#FFD700]/10 text-[#FFD700] hover:bg-[#FFD700]/20'
                  : link.muted
                  ? 'text-slate-400 hover:bg-white/5'
                  : 'hover:bg-white/5'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <MobileNav />
      </div>
    </nav>
  );
}

const NAV_LINKS = [
  { href: '/', label: '首页', icon: '🏠' },
  { href: '/bracket', label: '淘汰赛对阵', icon: '🏟️' },
  { href: '/live', label: '实时比分', icon: '⚡' },
  { href: '/share', label: '我的预测', icon: '🔮', highlight: true },
  { href: '/teams', label: '球队分析', icon: '⚽' },
  { href: '/methodology', label: '方法论', icon: '📊', muted: true },
];

// ============================================================
// Footer
// ============================================================

function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center text-sm text-slate-500">
        <p>基于 Elo 评分 + Dixon-Coles 双变量 Poisson + 蒙特卡洛 20,000 次模拟</p>
        <p className="mt-1">数据参考：FIFA 官方排名 · 历史国际比赛 | 仅供娱乐参考，不构成博彩建议 ⚽</p>
      </div>
    </footer>
  );
}
