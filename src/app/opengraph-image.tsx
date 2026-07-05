import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'World Cup 2026 AI Predictor — Monte Carlo × AI Predictions';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0A0E17 0%, #1a1f2e 50%, #0A0E17 100%)',
          fontFamily: 'system-ui, sans-serif',
          padding: 80,
        }}
      >
        {/* Trophy */}
        <div style={{ fontSize: 100, marginBottom: 20 }}>🏆</div>

        {/* Title */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            background: 'linear-gradient(90deg, #FFD700, #00E599)',
            backgroundClip: 'text',
            color: 'transparent',
            marginBottom: 16,
            textAlign: 'center',
          }}
        >
          AI 预测 2026 世界杯冠军
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 28,
            color: '#94A3B8',
            marginBottom: 40,
            textAlign: 'center',
          }}
        >
          Elo × Dixon-Coles Poisson × 蒙特卡洛 20,000 次模拟
        </div>

        {/* Stats row */}
        <div
          style={{
            display: 'flex',
            gap: 48,
            fontSize: 20,
            color: '#64748B',
          }}
        >
          <span>48 支球队</span>
          <span>20,000 次模拟</span>
          <span>AI 深度分析</span>
          <span>实时比分</span>
        </div>

        {/* URL */}
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            right: 80,
            fontSize: 20,
            color: '#475569',
          }}
        >
          worldcup-ai-predictor.vercel.app
        </div>
      </div>
    ),
    { ...size },
  );
}
