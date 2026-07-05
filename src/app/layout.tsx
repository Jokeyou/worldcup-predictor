import type { Metadata } from 'next';
import './globals.css';
import { AppNav } from '@/components/AppNav';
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
        <AppNav />
        {children}
        <Footer />
      </body>
    </html>
  );
}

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
