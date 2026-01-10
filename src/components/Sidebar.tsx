'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Radar,
  Target,
  Users,
  Trophy,
  TrendingUp,
  Cpu,
  Flag,
  Swords,
  ChevronRight,
  Activity,
  Zap
} from 'lucide-react';

const menuItems = [
  { href: '/', icon: LayoutDashboard, label: '대시보드', description: '통합 분석 현황' },
  { href: '/team-dna', icon: Radar, label: '팀 DNA 분석', description: '전술 스타일 프로파일' },
  { href: '/weakness', icon: Target, label: '약점 탐지', description: 'AI 히트맵 분석' },
  { href: '/tactics', icon: Swords, label: '전술 매칭', description: '팀 간 궁합 예측' },
  { href: '/setpiece', icon: Flag, label: '세트피스 분석', description: '코너킥/프리킥 패턴' },
  { href: '/players', icon: Users, label: '선수 분석', description: '개인 스탯 비교' },
  { href: '/standings', icon: Trophy, label: '순위표', description: '시즌 성적표' },
  { href: '/prediction', icon: TrendingUp, label: 'AI 예측', description: '경기 결과 예측' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#050505]/95 backdrop-blur-xl border-r border-zinc-800/50 flex flex-col z-50 overflow-hidden">
      {/* 배경 효과 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-emerald-500/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-emerald-500/3 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px]" />
      </div>

      {/* Logo */}
      <div className={`relative p-6 border-b border-zinc-800/50 ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
        <div className="flex items-center gap-3 group">
          {/* 로고 아이콘 */}
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-shadow duration-500">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            {/* 글로우 이펙트 */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
          </div>

          <div>
            <h1 className="text-xl font-display font-black text-white tracking-wider">
              K-TACTIC
            </h1>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono text-emerald-400 tracking-[0.2em]">TACTICAL AI</span>
              <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* 실시간 상태 배지 */}
      <div className={`relative px-4 py-3 ${mounted ? 'animate-fade-in-left animation-delay-100' : 'opacity-0'}`}>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-mono text-emerald-400 tracking-wider">LIVE DATA SYNC</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto relative">
        <ul className="space-y-1">
          {menuItems.map((item, index) => {
            const isActive = pathname === item.href;
            const isHovered = hoveredItem === item.href;

            return (
              <li
                key={item.href}
                className={mounted ? `animate-fade-in-left` : 'opacity-0'}
                style={{ animationDelay: `${(index + 2) * 50}ms` }}
              >
                <Link
                  href={item.href}
                  className={`
                    relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
                    ${isActive
                      ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/10 text-white'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                    }
                  `}
                  onMouseEnter={() => setHoveredItem(item.href)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {/* 활성 상태 좌측 바 */}
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-r-full shadow-lg shadow-emerald-500/50" />
                  )}

                  {/* 아이콘 컨테이너 */}
                  <div className={`
                    relative w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300
                    ${isActive
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : isHovered
                        ? 'bg-zinc-700/50 text-emerald-400'
                        : 'bg-zinc-800/30'
                    }
                  `}>
                    <item.icon className="w-4.5 h-4.5" />
                    {isActive && (
                      <div className="absolute inset-0 rounded-lg bg-emerald-500/20 blur-md" />
                    )}
                  </div>

                  {/* 텍스트 */}
                  <div className="flex-1 min-w-0">
                    <span className={`block text-sm font-medium truncate ${isActive ? 'text-white' : ''}`}>
                      {item.label}
                    </span>
                    {(isActive || isHovered) && (
                      <span className="block text-[10px] text-zinc-500 truncate animate-fade-in-up">
                        {item.description}
                      </span>
                    )}
                  </div>

                  {/* 화살표 */}
                  {isActive && (
                    <ChevronRight className="w-4 h-4 text-emerald-400" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer - 대회 정보 */}
      <div className={`relative p-4 border-t border-zinc-800/50 ${mounted ? 'animate-fade-in-up animation-delay-500' : 'opacity-0'}`}>
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950 p-4 border border-zinc-800/50">
          {/* 배경 패턴 */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/20 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-cyan-500/20 rounded-full blur-2xl" />
          </div>

          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-[10px] font-mono text-amber-400 tracking-wider">COMPETITION</span>
            </div>
            <p className="text-sm font-bold text-white mb-1">
              K리그-서울시립대 AI 경진대회
            </p>
            <p className="text-xs text-emerald-400 font-mono">
              Track 2: 아이디어 부문
            </p>

            {/* 진행 바 */}
            <div className="mt-3 space-y-1">
              <div className="flex items-center justify-between text-[10px] text-zinc-500">
                <span>개발 진행률</span>
                <span className="text-emerald-400">95%</span>
              </div>
              <div className="progress-bar h-1.5">
                <div className="progress-bar-fill" style={{ width: '95%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* 버전 정보 */}
        <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-zinc-600">
          <span>v1.0.0</span>
          <span>•</span>
          <span>Powered by AI</span>
        </div>
      </div>
    </aside>
  );
}
