'use client';

import { useState } from 'react';
import { Trophy, Users, Target, TrendingUp, Zap, Shield, Layers, Grid3X3 } from 'lucide-react';
import StatCard from '@/components/StatCard';
import TeamRadarChart from '@/components/TeamRadarChart';
import teamsData from '@/data/teams.json';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Background3D, BarChart3D, RadarChart3D } from '@/components/3d';

const COLORS = ['#10b981', '#059669', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
const TEAM_COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b'];

export default function Dashboard() {
  const [radarViewMode, setRadarViewMode] = useState<'2d' | '3d'>('3d');
  const [barViewMode, setBarViewMode] = useState<'2d' | '3d'>('3d');

  const topTeams = teamsData.standings.slice(0, 4).map(t => t.team);
  const goalsData = [...teamsData.standings]
    .sort((a, b) => b.goals_for - a.goals_for)
    .slice(0, 6)
    .map(t => ({ name: t.team.replace(' FC', '').replace(' HD', ''), goals: t.goals_for, value: t.goals_for }));

  const getMetrics = (teamName: string) => {
    return teamsData.metrics.find(m => m.team === teamName);
  };

  return (
    <div className="space-y-8 relative">
      {/* 3D Background */}
      <Background3D />
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-mono text-zinc-500 tracking-widest mb-2">DASHBOARD — OVERVIEW</p>
          <div className="h-0.5 w-16 bg-gradient-to-r from-emerald-500 to-green-500 mb-3"></div>
          <h1 className="text-4xl font-black text-white mb-2">K-Tactic AI 대시보드</h1>
          <p className="text-zinc-400">K리그 2024 시즌 전술 분석 인사이트</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-sm border border-emerald-500/30">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
          실시간 분석 중
        </div>
      </div>

      {/* Stats Grid - D2 Style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-zinc-900 p-6 rounded-xl border-l-4 border-emerald-500 hover-lift">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs font-mono text-zinc-500 tracking-widest">MATCHES</p>
              <p className="text-3xl font-black text-white">198</p>
              <p className="text-sm text-zinc-400">분석 경기 수</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-600 to-green-600 p-6 rounded-xl hover-lift relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12"></div>
          <div className="relative z-10">
            <p className="text-xs font-mono text-white/70 tracking-widest">EVENTS</p>
            <p className="text-3xl font-black text-white">579,306</p>
            <p className="text-sm text-white/80">이벤트 데이터</p>
          </div>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl border-l-4 border-emerald-500 hover-lift">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <Shield className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs font-mono text-zinc-500 tracking-widest">TEAMS</p>
              <p className="text-3xl font-black text-white">12</p>
              <p className="text-sm text-zinc-400">K리그1 전체 팀</p>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl border-l-4 border-amber-500 hover-lift">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <p className="text-xs font-mono text-amber-500 tracking-widest">PLAYERS</p>
              <p className="text-3xl font-black text-white">446</p>
              <p className="text-sm text-zinc-400">시즌 출전 선수</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team DNA Radar */}
        <div className="bg-zinc-900/80 backdrop-blur-sm rounded-xl p-6 border border-zinc-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs font-mono text-zinc-500 tracking-widest mb-1">TACTICAL DNA</p>
              <h2 className="text-xl font-black text-white">상위 4팀 전술 DNA 비교</h2>
            </div>
            <div className="flex items-center gap-2 bg-zinc-800 rounded-lg p-1">
              <button
                onClick={() => setRadarViewMode('2d')}
                className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-all ${
                  radarViewMode === '2d' ? 'bg-emerald-500 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Grid3X3 className="w-3 h-3" />
                2D
              </button>
              <button
                onClick={() => setRadarViewMode('3d')}
                className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-all ${
                  radarViewMode === '3d' ? 'bg-emerald-500 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Layers className="w-3 h-3" />
                3D
              </button>
            </div>
          </div>
          {radarViewMode === '2d' ? (
            <TeamRadarChart teams={teamsData.metrics} selectedTeams={topTeams} />
          ) : (
            <RadarChart3D
              teams={topTeams.map((teamName, index) => {
                const metrics = getMetrics(teamName);
                return {
                  name: teamName,
                  color: TEAM_COLORS[index % TEAM_COLORS.length],
                  data: [
                    { axis: '패스', value: metrics?.pass_success_rate || 0 },
                    { axis: '전진패스', value: (metrics?.forward_pass_rate || 0) * 1.5 },
                    { axis: '결정력', value: (metrics?.shot_conversion || 0) * 5 },
                    { axis: '태클', value: (metrics?.tackle_success_rate || 0) * 2 },
                    { axis: '공격성', value: (metrics?.attack_zone_pct || 0) * 3 },
                  ],
                };
              })}
            />
          )}
        </div>

        {/* Goals Chart */}
        <div className="bg-zinc-900/80 backdrop-blur-sm rounded-xl p-6 border border-zinc-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs font-mono text-zinc-500 tracking-widest mb-1">SCORING ANALYSIS</p>
              <h2 className="text-xl font-black text-white">팀별 득점 현황</h2>
            </div>
            <div className="flex items-center gap-2 bg-zinc-800 rounded-lg p-1">
              <button
                onClick={() => setBarViewMode('2d')}
                className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-all ${
                  barViewMode === '2d' ? 'bg-emerald-500 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Grid3X3 className="w-3 h-3" />
                2D
              </button>
              <button
                onClick={() => setBarViewMode('3d')}
                className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-all ${
                  barViewMode === '3d' ? 'bg-emerald-500 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Layers className="w-3 h-3" />
                3D
              </button>
            </div>
          </div>
          {barViewMode === '2d' ? (
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={goalsData} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                  <XAxis type="number" stroke="#71717a" />
                  <YAxis type="category" dataKey="name" stroke="#a1a1aa" width={80} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#18181b',
                      border: '1px solid #27272a',
                      borderRadius: '8px',
                      color: '#ededed',
                    }}
                  />
                  <Bar dataKey="goals" radius={[0, 4, 4, 0]}>
                    {goalsData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <BarChart3D
              data={goalsData.map((d, i) => ({
                name: d.name,
                value: d.goals,
                color: COLORS[i % COLORS.length],
              }))}
              title=""
              maxValue={70}
            />
          )}
        </div>
      </div>

      {/* Standings Preview */}
      <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs font-mono text-zinc-500 tracking-widest mb-1">STANDINGS</p>
            <h2 className="text-xl font-black text-white">K리그 2024 순위표</h2>
          </div>
          <a href="/standings" className="text-emerald-400 hover:text-emerald-300 text-sm font-bold">
            전체 보기 →
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-emerald-600">
                <th className="text-left py-3 px-4 text-white font-bold text-sm">순위</th>
                <th className="text-left py-3 px-4 text-white font-bold text-sm">팀</th>
                <th className="text-center py-3 px-4 text-white font-bold text-sm">경기</th>
                <th className="text-center py-3 px-4 text-white font-bold text-sm">승</th>
                <th className="text-center py-3 px-4 text-white font-bold text-sm">무</th>
                <th className="text-center py-3 px-4 text-white font-bold text-sm">패</th>
                <th className="text-center py-3 px-4 text-white font-bold text-sm">득실</th>
                <th className="text-center py-3 px-4 text-white font-bold text-sm">승점</th>
              </tr>
            </thead>
            <tbody>
              {teamsData.standings.slice(0, 6).map((team) => (
                <tr key={team.team} className="border-b border-zinc-800 hover:bg-zinc-800/50">
                  <td className="py-3 px-4">
                    <span className={`rank-badge ${team.rank <= 3 ? `rank-${team.rank}` : 'bg-zinc-700 text-zinc-300'}`}>
                      {team.rank}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-white">{team.team}</td>
                  <td className="text-center py-3 px-4 text-zinc-400">{team.games}</td>
                  <td className="text-center py-3 px-4 text-emerald-400 font-bold">{team.wins}</td>
                  <td className="text-center py-3 px-4 text-zinc-400">{team.draws}</td>
                  <td className="text-center py-3 px-4 text-red-400">{team.losses}</td>
                  <td className="text-center py-3 px-4">
                    <span className={team.goal_diff > 0 ? 'text-emerald-400' : team.goal_diff < 0 ? 'text-red-400' : 'text-zinc-400'}>
                      {team.goal_diff > 0 ? '+' : ''}{team.goal_diff}
                    </span>
                  </td>
                  <td className="text-center py-3 px-4 font-black text-white text-lg">{team.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Scorers */}
      <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
        <div className="mb-6">
          <p className="text-xs font-mono text-zinc-500 tracking-widest mb-1">TOP SCORERS</p>
          <h2 className="text-xl font-black text-white">득점 TOP 5</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {teamsData.topScorers.map((player, index) => (
            <div key={player.name} className="bg-zinc-800 rounded-lg p-4 text-center hover-lift">
              <div className={`w-10 h-10 mx-auto mb-3 rounded-full flex items-center justify-center font-black ${
                index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-black' :
                index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-black' :
                index === 2 ? 'bg-gradient-to-br from-amber-600 to-amber-800 text-white' :
                'bg-zinc-700 text-zinc-300'
              }`}>
                {index + 1}
              </div>
              <p className="font-bold text-white">{player.name}</p>
              <p className="text-sm text-zinc-500 mb-2">{player.team}</p>
              <p className="text-2xl font-black text-emerald-400">{player.goals}<span className="text-sm text-zinc-500 ml-1">골</span></p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
