'use client';

import { useState, useEffect } from 'react';
import teamsData from '@/data/teams.json';
import { Search, ChevronDown, Trophy, Target, Zap, Users, Sparkles } from 'lucide-react';

const playerData = [
  { name: '일류첸코', team: 'FC서울', position: 'FW', goals: 14, shots: 50, passRate: 75.5 },
  { name: '무고사', team: '인천 유나이티드', position: 'FW', goals: 14, shots: 76, passRate: 71.3 },
  { name: '이상헌', team: '강원FC', position: 'FW', goals: 12, shots: 55, passRate: 82.6 },
  { name: '세징야', team: '대구FC', position: 'FW', goals: 11, shots: 94, passRate: 82.4 },
  { name: '양민혁', team: '강원FC', position: 'MF', goals: 10, shots: 47, passRate: 82.5 },
  { name: '이승우', team: '강원FC', position: 'FW', goals: 10, shots: 38, passRate: 79.2 },
  { name: '박승호', team: '김천 상무', position: 'FW', goals: 9, shots: 31, passRate: 76.8 },
  { name: '주민규', team: '울산 HD FC', position: 'FW', goals: 8, shots: 49, passRate: 82.2 },
  { name: '정승원', team: '수원FC', position: 'MF', goals: 8, shots: 44, passRate: 83.3 },
  { name: '이동경', team: '울산 HD FC', position: 'MF', goals: 7, shots: 23, passRate: 84.6 },
  { name: '안데르손', team: '수원FC', position: 'FW', goals: 6, shots: 79, passRate: 82.6 },
  { name: '루빅손', team: '울산 HD FC', position: 'FW', goals: 6, shots: 28, passRate: 78.4 },
  { name: '이기혁', team: '강원FC', position: 'DF', goals: 0, shots: 3, passRate: 89.4 },
  { name: '정호연', team: '광주FC', position: 'MF', goals: 0, shots: 26, passRate: 90.8 },
  { name: '김봉수', team: '김천 상무', position: 'DF', goals: 0, shots: 6, passRate: 93.3 },
];

export default function PlayersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('전체');
  const [selectedPosition, setSelectedPosition] = useState('전체');
  const [sortBy, setSortBy] = useState<'goals' | 'shots' | 'passRate'>('goals');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredPlayers = playerData
    .filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           p.team.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTeam = selectedTeam === '전체' || p.team === selectedTeam;
      const matchesPosition = selectedPosition === '전체' || p.position === selectedPosition;
      return matchesSearch && matchesTeam && matchesPosition;
    })
    .sort((a, b) => b[sortBy] - a[sortBy]);

  const teams = ['전체', ...new Set(playerData.map(p => p.team))];
  const positions = ['전체', 'FW', 'MF', 'DF'];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className={`flex items-start justify-between ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-amber-500 to-transparent" />
            <span className="text-xs font-mono text-amber-400 tracking-[0.2em]">PLAYER — ANALYSIS</span>
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-display font-black tracking-tight">
              <span className="gradient-text">선수</span>
              <span className="text-white ml-3">분석</span>
            </h1>
            <p className="text-zinc-400">
              K리그 2024 시즌 주요 선수 통계
              <span className="inline-flex items-center gap-1 ml-2 text-amber-400">
                <Sparkles className="w-4 h-4" />
                TOP 15
              </span>
            </p>
          </div>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center border border-amber-500/30">
          <Users className="w-7 h-7 text-amber-400" />
        </div>
      </div>

      {/* Top Performers */}
      <div
        className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '100ms' }}
      >
        <div className="glass-card-strong rounded-2xl p-6 border-l-4 border-amber-500 hover-lift">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-yellow-500/20 flex items-center justify-center border border-amber-500/30">
              <Trophy className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <p className="text-[10px] font-mono text-amber-400 tracking-[0.15em]">TOP SCORER</p>
              <p className="font-display font-bold text-white">일류첸코 / 무고사</p>
            </div>
          </div>
          <p className="text-4xl font-display font-black text-amber-400">14<span className="text-lg text-zinc-500 ml-1">골</span></p>
        </div>

        <div className="glass-card-strong rounded-2xl p-6 border-l-4 border-purple-500 hover-lift">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30">
              <Target className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-[10px] font-mono text-purple-400 tracking-[0.15em]">MOST SHOTS</p>
              <p className="font-display font-bold text-white">세징야</p>
            </div>
          </div>
          <p className="text-4xl font-display font-black text-purple-400">94<span className="text-lg text-zinc-500 ml-1">회</span></p>
        </div>

        <div className="glass-card-strong rounded-2xl p-6 border-l-4 border-emerald-500 hover-lift">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center border border-emerald-500/30">
              <Zap className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <p className="text-[10px] font-mono text-emerald-400 tracking-[0.15em]">BEST PASS RATE</p>
              <p className="font-display font-bold text-white">김봉수</p>
            </div>
          </div>
          <p className="text-4xl font-display font-black text-emerald-400">93.3<span className="text-lg text-zinc-500 ml-1">%</span></p>
        </div>
      </div>

      {/* Filters */}
      <div
        className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '150ms' }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-4 bg-gradient-to-b from-blue-400 to-cyan-400 rounded-full" />
          <span className="text-[10px] font-mono text-blue-400 tracking-[0.15em]">FILTERS</span>
        </div>
        <div className="flex flex-wrap gap-4">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input
              type="text"
              placeholder="선수명 또는 팀명 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-zinc-900/80 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* Team Filter */}
          <div className="relative">
            <select
              value={selectedTeam}
              onChange={(e) => setSelectedTeam(e.target.value)}
              className="appearance-none px-4 py-3 pr-10 bg-zinc-900/80 border border-zinc-700 rounded-xl text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              {teams.map(team => (
                <option key={team} value={team}>{team}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>

          {/* Position Filter */}
          <div className="relative">
            <select
              value={selectedPosition}
              onChange={(e) => setSelectedPosition(e.target.value)}
              className="appearance-none px-4 py-3 pr-10 bg-zinc-900/80 border border-zinc-700 rounded-xl text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              {positions.map(pos => (
                <option key={pos} value={pos}>{pos === '전체' ? '전체 포지션' : pos}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'goals' | 'shots' | 'passRate')}
              className="appearance-none px-4 py-3 pr-10 bg-zinc-900/80 border border-zinc-700 rounded-xl text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="goals">득점순</option>
              <option value="shots">슈팅순</option>
              <option value="passRate">패스성공률순</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Player Table */}
      <div
        className={`glass-card-strong rounded-2xl overflow-hidden border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '200ms' }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-emerald-600 to-cyan-600">
                <th className="text-left py-4 px-6 text-white font-mono text-xs tracking-wider">#</th>
                <th className="text-left py-4 px-6 text-white font-mono text-xs tracking-wider">PLAYER</th>
                <th className="text-left py-4 px-6 text-white font-mono text-xs tracking-wider">TEAM</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">POS</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">GOALS</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">SHOTS</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">PASS RATE</th>
              </tr>
            </thead>
            <tbody>
              {filteredPlayers.map((player, index) => (
                <tr
                  key={player.name}
                  className="border-b border-zinc-800/50 hover:bg-zinc-900/50 transition-colors"
                  style={{ animationDelay: `${250 + index * 30}ms` }}
                >
                  <td className="py-4 px-6 text-zinc-500 font-mono">{index + 1}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center text-white font-display font-bold shadow-lg shadow-emerald-500/20">
                        {player.name.charAt(0)}
                      </div>
                      <span className="font-display font-bold text-white">{player.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-zinc-400">{player.team}</td>
                  <td className="text-center py-4 px-6">
                    <span className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold ${
                      player.position === 'FW' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                      player.position === 'MF' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                      'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}>
                      {player.position}
                    </span>
                  </td>
                  <td className="text-center py-4 px-6">
                    <span className="text-2xl font-display font-black text-white">{player.goals}</span>
                  </td>
                  <td className="text-center py-4 px-6 text-zinc-300 font-mono">{player.shots}</td>
                  <td className="text-center py-4 px-6">
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-20 h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                          style={{ width: `${player.passRate}%` }}
                        />
                      </div>
                      <span className="text-zinc-400 text-sm font-mono w-14">{player.passRate}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
