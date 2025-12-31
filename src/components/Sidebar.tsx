'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Radar,
  Target,
  Users,
  Trophy,
  TrendingUp,
  Cpu,
  Flag,
  Swords
} from 'lucide-react';

const menuItems = [
  { href: '/', icon: LayoutDashboard, label: '대시보드' },
  { href: '/team-dna', icon: Radar, label: '팀 DNA 분석' },
  { href: '/weakness', icon: Target, label: '약점 탐지' },
  { href: '/tactics', icon: Swords, label: '전술 매칭' },
  { href: '/setpiece', icon: Flag, label: '세트피스 분석' },
  { href: '/players', icon: Users, label: '선수 분석' },
  { href: '/standings', icon: Trophy, label: '순위표' },
  { href: '/prediction', icon: TrendingUp, label: 'AI 예측' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0d0d0d] border-r border-[#27272a] flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 border-b border-[#27272a]">
        <div className="flex items-center gap-3">
          <div className="w-1 h-12 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full"></div>
          <div>
            <h1 className="text-xl font-black text-white">K-Tactic AI</h1>
            <p className="text-xs text-zinc-500 font-mono tracking-wider">TACTICAL INTELLIGENCE</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-400 border-l-4 border-emerald-500 ml-[-4px] pl-[calc(1rem+4px)]'
                      : 'text-zinc-400 hover:bg-[#1a1a1a] hover:text-white hover:border-l-4 hover:border-zinc-600 hover:ml-[-4px] hover:pl-[calc(1rem+4px)]'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[#27272a]">
        <div className="bg-gradient-to-r from-emerald-600/20 to-green-600/20 rounded-lg p-4 border-l-4 border-emerald-500">
          <p className="text-xs text-zinc-500 font-mono tracking-wider mb-1">COMPETITION</p>
          <p className="text-sm font-bold text-white">K리그-서울시립대 AI 경진대회</p>
          <p className="text-xs text-emerald-400 mt-1">Track 2: 아이디어 부문</p>
        </div>
      </div>
    </aside>
  );
}
