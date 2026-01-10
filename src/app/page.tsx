'use client';

import { useState, useEffect } from 'react';
import { Trophy, Users, Target, TrendingUp, Zap, Shield, Layers, Grid3X3, Activity, ChevronRight, Sparkles, BarChart3 } from 'lucide-react';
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

const COLORS = ['#10b981', '#06b6d4', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
const TEAM_COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b'];

// 카운트업 애니메이션 훅
function useCountUp(target: number, duration: number = 2000, start: boolean = true) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // easeOutExpo for smooth deceleration
      const easeOutExpo = 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOutExpo * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration, start]);

  return count;
}

export default function Dashboard() {
  const [radarViewMode, setRadarViewMode] = useState<'2d' | '3d'>('3d');
  const [barViewMode, setBarViewMode] = useState<'2d' | '3d'>('3d');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 카운트업 애니메이션
  const matchesCount = useCountUp(198, 2000, mounted);
  const eventsCount = useCountUp(579307, 2500, mounted);
  const teamsCount = useCountUp(12, 1500, mounted);
  const playersCount = useCountUp(446, 2000, mounted);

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

      {/* Header Section */}
      <div className={`flex items-start justify-between ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
        <div className="space-y-4">
          {/* 라벨 */}
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-emerald-500 to-transparent" />
            <span className="text-xs font-mono text-emerald-400 tracking-[0.2em]">DASHBOARD — OVERVIEW</span>
          </div>

          {/* 타이틀 */}
          <div className="space-y-2">
            <h1 className="text-5xl font-display font-black tracking-tight">
              <span className="gradient-text">K-Tactic AI</span>
              <span className="text-white ml-3">대시보드</span>
            </h1>
            <p className="text-zinc-400 text-lg">
              K리그 2024 시즌 전술 분석 인사이트
              <span className="inline-flex items-center gap-1 ml-2 text-emerald-400">
                <Sparkles className="w-4 h-4" />
                실시간 업데이트
              </span>
            </p>
          </div>
        </div>

        {/* 실시간 상태 배지 */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 glass-card px-4 py-2 rounded-full border border-emerald-500/30">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-mono text-emerald-400">실시간 분석 중</span>
          </div>
        </div>
      </div>

      {/* Stats Grid - Premium Design */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Matches Card */}
        <div
          className={`stat-card stat-card-emerald p-6 rounded-2xl hover-lift ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '100ms' }}
        >
          <div className="flex items-start justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-emerald-400 tracking-[0.15em]">MATCHES</span>
                <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
              </div>
              <p className="text-4xl font-display font-black text-white tabular-nums">
                {matchesCount.toLocaleString()}
              </p>
              <p className="text-sm text-zinc-500">분석 경기 수</p>
            </div>
            <div className="w-14 h-14 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
              <Trophy className="w-7 h-7 text-emerald-400" />
            </div>
          </div>
        </div>

        {/* Events Card - Featured */}
        <div
          className={`relative p-6 rounded-2xl overflow-hidden hover-lift ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '200ms' }}
        >
          {/* 그라디언트 배경 */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-emerald-500 to-cyan-500" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />

          {/* 장식 원 */}
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-sm" />
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-black/10 rounded-full" />

          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-white/70 tracking-[0.15em]">EVENTS</span>
              <Zap className="w-3 h-3 text-white/70" />
            </div>
            <p className="text-4xl font-display font-black text-white tabular-nums">
              {eventsCount.toLocaleString()}
            </p>
            <p className="text-sm text-white/80">이벤트 데이터</p>
          </div>
        </div>

        {/* Teams Card */}
        <div
          className={`stat-card stat-card-emerald p-6 rounded-2xl hover-lift ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '300ms' }}
        >
          <div className="flex items-start justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-emerald-400 tracking-[0.15em]">TEAMS</span>
              <p className="text-4xl font-display font-black text-white tabular-nums">
                {teamsCount}
              </p>
              <p className="text-sm text-zinc-500">K리그1 전체 팀</p>
            </div>
            <div className="w-14 h-14 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
              <Shield className="w-7 h-7 text-emerald-400" />
            </div>
          </div>
        </div>

        {/* Players Card */}
        <div
          className={`stat-card stat-card-amber p-6 rounded-2xl hover-lift ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '400ms' }}
        >
          <div className="flex items-start justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-amber-400 tracking-[0.15em]">PLAYERS</span>
              <p className="text-4xl font-display font-black text-white tabular-nums">
                {playersCount.toLocaleString()}
              </p>
              <p className="text-sm text-zinc-500">시즌 출전 선수</p>
            </div>
            <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
              <Users className="w-7 h-7 text-amber-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team DNA Radar */}
        <div
          className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-left' : 'opacity-0'}`}
          style={{ animationDelay: '500ms' }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-1 h-4 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full" />
                <span className="text-[10px] font-mono text-emerald-400 tracking-[0.15em]">TACTICAL DNA</span>
              </div>
              <h2 className="text-xl font-display font-bold text-white">상위 4팀 전술 DNA 비교</h2>
            </div>
            <div className="flex items-center gap-1 bg-zinc-900/80 rounded-lg p-1 border border-zinc-800">
              <button
                onClick={() => setRadarViewMode('2d')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  radarViewMode === '2d'
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Grid3X3 className="w-3.5 h-3.5" />
                2D
              </button>
              <button
                onClick={() => setRadarViewMode('3d')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  radarViewMode === '3d'
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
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
        <div
          className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-right' : 'opacity-0'}`}
          style={{ animationDelay: '600ms' }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-1 h-4 bg-gradient-to-b from-cyan-400 to-emerald-400 rounded-full" />
                <span className="text-[10px] font-mono text-cyan-400 tracking-[0.15em]">SCORING ANALYSIS</span>
              </div>
              <h2 className="text-xl font-display font-bold text-white">팀별 득점 현황</h2>
            </div>
            <div className="flex items-center gap-1 bg-zinc-900/80 rounded-lg p-1 border border-zinc-800">
              <button
                onClick={() => setBarViewMode('2d')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  barViewMode === '2d'
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Grid3X3 className="w-3.5 h-3.5" />
                2D
              </button>
              <button
                onClick={() => setBarViewMode('3d')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  barViewMode === '3d'
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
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
                      backgroundColor: 'rgba(15, 15, 15, 0.95)',
                      border: '1px solid rgba(39, 39, 42, 0.5)',
                      borderRadius: '12px',
                      color: '#ededed',
                      boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                    }}
                  />
                  <Bar dataKey="goals" radius={[0, 8, 8, 0]}>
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
      <div
        className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '700ms' }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-1 h-4 bg-gradient-to-b from-amber-400 to-orange-400 rounded-full" />
              <span className="text-[10px] font-mono text-amber-400 tracking-[0.15em]">STANDINGS</span>
            </div>
            <h2 className="text-xl font-display font-bold text-white">K리그 2024 순위표</h2>
          </div>
          <a
            href="/standings"
            className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors group"
          >
            전체 보기
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-emerald-600 to-emerald-500">
                <th className="text-left py-3.5 px-4 text-white font-display font-semibold text-sm rounded-tl-lg">순위</th>
                <th className="text-left py-3.5 px-4 text-white font-display font-semibold text-sm">팀</th>
                <th className="text-center py-3.5 px-4 text-white font-display font-semibold text-sm">경기</th>
                <th className="text-center py-3.5 px-4 text-white font-display font-semibold text-sm">승</th>
                <th className="text-center py-3.5 px-4 text-white font-display font-semibold text-sm">무</th>
                <th className="text-center py-3.5 px-4 text-white font-display font-semibold text-sm">패</th>
                <th className="text-center py-3.5 px-4 text-white font-display font-semibold text-sm">득실</th>
                <th className="text-center py-3.5 px-4 text-white font-display font-semibold text-sm rounded-tr-lg">승점</th>
              </tr>
            </thead>
            <tbody>
              {teamsData.standings.slice(0, 6).map((team, index) => (
                <tr
                  key={team.team}
                  className="border-b border-zinc-800/50 hover:bg-emerald-500/5 transition-colors"
                  style={{ animationDelay: `${800 + index * 50}ms` }}
                >
                  <td className="py-3.5 px-4">
                    <span className={`rank-badge ${team.rank <= 3 ? `rank-${team.rank}` : 'bg-zinc-800 text-zinc-400'}`}>
                      {team.rank}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-white">{team.team}</td>
                  <td className="text-center py-3.5 px-4 text-zinc-400 tabular-nums">{team.games}</td>
                  <td className="text-center py-3.5 px-4 text-emerald-400 font-bold tabular-nums">{team.wins}</td>
                  <td className="text-center py-3.5 px-4 text-zinc-400 tabular-nums">{team.draws}</td>
                  <td className="text-center py-3.5 px-4 text-red-400 tabular-nums">{team.losses}</td>
                  <td className="text-center py-3.5 px-4">
                    <span className={`font-mono ${team.goal_diff > 0 ? 'text-emerald-400' : team.goal_diff < 0 ? 'text-red-400' : 'text-zinc-400'}`}>
                      {team.goal_diff > 0 ? '+' : ''}{team.goal_diff}
                    </span>
                  </td>
                  <td className="text-center py-3.5 px-4">
                    <span className="font-display font-black text-white text-lg">{team.points}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Scorers */}
      <div
        className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '800ms' }}
      >
        <div className="mb-6 space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-1 h-4 bg-gradient-to-b from-amber-400 to-yellow-400 rounded-full" />
            <span className="text-[10px] font-mono text-amber-400 tracking-[0.15em]">TOP SCORERS</span>
          </div>
          <h2 className="text-xl font-display font-bold text-white">득점 TOP 5</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {teamsData.topScorers.map((player, index) => (
            <div
              key={player.name}
              className={`relative overflow-hidden bg-zinc-900/80 rounded-xl p-5 text-center hover-lift border border-zinc-800/50 group ${
                mounted ? 'animate-scale-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${900 + index * 100}ms` }}
            >
              {/* 배경 글로우 */}
              {index < 3 && (
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  index === 0 ? 'bg-gradient-to-t from-yellow-500/10' :
                  index === 1 ? 'bg-gradient-to-t from-zinc-400/10' :
                  'bg-gradient-to-t from-amber-600/10'
                }`} />
              )}

              <div className="relative">
                {/* 순위 뱃지 */}
                <div className={`w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center font-display font-black text-lg shadow-lg ${
                  index === 0 ? 'bg-gradient-to-br from-yellow-400 to-amber-500 text-black shadow-yellow-500/30' :
                  index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-black shadow-gray-400/20' :
                  index === 2 ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-white shadow-amber-600/20' :
                  'bg-zinc-800 text-zinc-400'
                }`}>
                  {index + 1}
                </div>

                {/* 선수 정보 */}
                <p className="font-bold text-white text-lg mb-1">{player.name}</p>
                <p className="text-sm text-zinc-500 mb-3">{player.team}</p>

                {/* 득점 */}
                <div className="flex items-end justify-center gap-1">
                  <span className="text-3xl font-display font-black text-emerald-400">{player.goals}</span>
                  <span className="text-sm text-zinc-500 pb-1">골</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
