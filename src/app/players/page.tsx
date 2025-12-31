'use client';

import { useState } from 'react';
import teamsData from '@/data/teams.json';
import { Search, ChevronDown, Trophy, Target, Zap } from 'lucide-react';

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
      <div>
        <p className="text-xs font-mono text-zinc-500 tracking-widest mb-2">PLAYER ANALYSIS</p>
        <div className="h-0.5 w-16 bg-gradient-to-r from-emerald-500 to-green-500 mb-3"></div>
        <h1 className="text-4xl font-black text-white mb-2">선수 분석</h1>
        <p className="text-zinc-400">K리그 2024 시즌 주요 선수 통계</p>
      </div>

      {/* Top Performers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900 rounded-xl p-6 border-l-4 border-amber-500 hover-lift">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="text-xs font-mono text-zinc-500 tracking-widest">TOP SCORER</p>
              <p className="font-bold text-white">일류첸코 / 무고사</p>
            </div>
          </div>
          <p className="text-4xl font-black text-amber-400">14<span className="text-lg text-zinc-500 ml-1">골</span></p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 border-l-4 border-purple-500 hover-lift">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Target className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-xs font-mono text-zinc-500 tracking-widest">MOST SHOTS</p>
              <p className="font-bold text-white">세징야</p>
            </div>
          </div>
          <p className="text-4xl font-black text-purple-400">94<span className="text-lg text-zinc-500 ml-1">회</span></p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 border-l-4 border-emerald-500 hover-lift">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs font-mono text-zinc-500 tracking-widest">BEST PASS RATE</p>
              <p className="font-bold text-white">김봉수</p>
            </div>
          </div>
          <p className="text-4xl font-black text-emerald-400">93.3<span className="text-lg text-zinc-500 ml-1">%</span></p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
        <div className="flex flex-wrap gap-4">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input
              type="text"
              placeholder="선수명 또는 팀명 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Team Filter */}
          <div className="relative">
            <select
              value={selectedTeam}
              onChange={(e) => setSelectedTeam(e.target.value)}
              className="appearance-none px-4 py-3 pr-10 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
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
              className="appearance-none px-4 py-3 pr-10 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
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
              className="appearance-none px-4 py-3 pr-10 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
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
      <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-emerald-600">
                <th className="text-left py-4 px-6 text-white font-bold text-sm">#</th>
                <th className="text-left py-4 px-6 text-white font-bold text-sm">선수</th>
                <th className="text-left py-4 px-6 text-white font-bold text-sm">팀</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">포지션</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">득점</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">슈팅</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">패스 성공률</th>
              </tr>
            </thead>
            <tbody>
              {filteredPlayers.map((player, index) => (
                <tr key={player.name} className="border-b border-zinc-800 hover:bg-zinc-800/50">
                  <td className="py-4 px-6 text-zinc-500">{index + 1}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold">
                        {player.name.charAt(0)}
                      </div>
                      <span className="font-medium text-white">{player.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-zinc-400">{player.team}</td>
                  <td className="text-center py-4 px-6">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      player.position === 'FW' ? 'bg-red-500/20 text-red-400' :
                      player.position === 'MF' ? 'bg-emerald-500/20 text-emerald-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {player.position}
                    </span>
                  </td>
                  <td className="text-center py-4 px-6">
                    <span className="text-xl font-black text-white">{player.goals}</span>
                  </td>
                  <td className="text-center py-4 px-6 text-zinc-300">{player.shots}</td>
                  <td className="text-center py-4 px-6">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-2 bg-zinc-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${player.passRate}%` }}
                        />
                      </div>
                      <span className="text-zinc-400 text-sm w-12">{player.passRate}%</span>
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
