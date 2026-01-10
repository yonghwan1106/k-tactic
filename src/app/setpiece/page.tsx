'use client';

import { useState, useEffect } from 'react';
import teamsData from '@/data/teams.json';
import setpieceData from '@/data/setpieces.json';
import { Flag, Target, CircleDot, Goal, TrendingUp, Sparkles, Check } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';

const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export default function SetPiecePage() {
  const [selectedTeam, setSelectedTeam] = useState('울산 HD FC');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getSetPieceData = (teamName: string) => {
    // teams.json과 setpieces.json의 팀명이 일치하므로 직접 사용
    return (setpieceData as any)[teamName];
  };

  const data = getSetPieceData(selectedTeam);

  const cornerComparisonData = teamsData.standings.map(team => {
    const spData = getSetPieceData(team.team);
    return {
      name: team.team.replace(' FC', '').replace(' HD', '').replace(' 프로축구단', '').replace(' 모터스', '').replace(' 시티즌', '').replace(' 스틸러스', ''),
      fullName: team.team,
      rate: spData?.corners?.success_rate || 0,
    };
  }).sort((a, b) => b.rate - a.rate);

  const radarData = data ? [
    { subject: '코너킥', value: data.corners.success_rate, fullMark: 100 },
    { subject: '프리킥', value: data.freekicks.success_rate, fullMark: 100 },
    { subject: '쓰로인', value: data.throwins.success_rate, fullMark: 100 },
    { subject: '골킥', value: data.goalkicks.success_rate, fullMark: 100 },
  ] : [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className={`flex items-start justify-between ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-blue-500 to-transparent" />
            <span className="text-xs font-mono text-blue-400 tracking-[0.2em]">SET PIECE — ANALYSIS</span>
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-display font-black tracking-tight">
              <span className="gradient-text">세트피스</span>
              <span className="text-white ml-3">분석</span>
            </h1>
            <p className="text-zinc-400">
              코너킥, 프리킥, 쓰로인 등 세트피스 성공 패턴 분석
              <span className="inline-flex items-center gap-1 ml-2 text-blue-400">
                <Sparkles className="w-4 h-4" />
                상세 통계
              </span>
            </p>
          </div>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center border border-blue-500/30">
          <Flag className="w-7 h-7 text-blue-400" />
        </div>
      </div>

      {/* Team Selection */}
      <div
        className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '100ms' }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-4 bg-gradient-to-b from-blue-400 to-cyan-400 rounded-full" />
          <span className="text-[10px] font-mono text-blue-400 tracking-[0.15em]">TEAM SELECTION</span>
        </div>
        <h2 className="text-lg font-display font-bold text-white mb-4">팀 선택</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {teamsData.standings.map((team, index) => (
            <button
              key={team.team}
              onClick={() => setSelectedTeam(team.team)}
              className={`relative px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                selectedTeam === team.team
                  ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-400 border border-blue-500/50 shadow-lg shadow-blue-500/10'
                  : 'bg-zinc-900/50 text-zinc-400 border border-zinc-800 hover:border-zinc-600 hover:text-white'
              }`}
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <div className="flex items-center justify-center gap-2">
                {selectedTeam === team.team && (
                  <Check className="w-4 h-4 text-blue-400" />
                )}
                <span>{team.team.replace(' 프로축구단', '').replace(' FC', '').replace(' HD', '')}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Stats Overview */}
      {data && (
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '150ms' }}
        >
          <div className="glass-card-strong rounded-2xl p-5 border border-zinc-800/50 hover-lift">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center border border-blue-500/30">
                <Flag className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-zinc-500 text-xs font-mono">CORNER</span>
            </div>
            <p className="text-3xl font-display font-black text-white">{data.corners.total}</p>
            <p className="text-sm text-emerald-400 font-mono mt-1">SUCCESS {data.corners.success_rate}%</p>
          </div>

          <div className="glass-card-strong rounded-2xl p-5 border border-zinc-800/50 hover-lift">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 flex items-center justify-center border border-emerald-500/30">
                <Target className="w-6 h-6 text-emerald-400" />
              </div>
              <span className="text-zinc-500 text-xs font-mono">FREE KICK</span>
            </div>
            <p className="text-3xl font-display font-black text-white">{data.freekicks.total}</p>
            <p className="text-sm text-emerald-400 font-mono mt-1">SUCCESS {data.freekicks.success_rate}%</p>
          </div>

          <div className="glass-card-strong rounded-2xl p-5 border border-zinc-800/50 hover-lift">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center border border-purple-500/30">
                <CircleDot className="w-6 h-6 text-purple-400" />
              </div>
              <span className="text-zinc-500 text-xs font-mono">THROW-IN</span>
            </div>
            <p className="text-3xl font-display font-black text-white">{data.throwins.total}</p>
            <p className="text-sm text-emerald-400 font-mono mt-1">SUCCESS {data.throwins.success_rate}%</p>
          </div>

          <div className="glass-card-strong rounded-2xl p-5 border border-zinc-800/50 hover-lift">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center border border-orange-500/30">
                <Goal className="w-6 h-6 text-orange-400" />
              </div>
              <span className="text-zinc-500 text-xs font-mono">GOAL KICK</span>
            </div>
            <p className="text-3xl font-display font-black text-white">{data.goalkicks.total}</p>
            <p className="text-sm text-emerald-400 font-mono mt-1">SUCCESS {data.goalkicks.success_rate}%</p>
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <div
          className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '200ms' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-4 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full" />
            <span className="text-[10px] font-mono text-purple-400 tracking-[0.15em]">SET PIECE PROFILE</span>
          </div>
          <h2 className="text-xl font-display font-bold text-white mb-4">{selectedTeam} 세트피스 프로필</h2>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#27272a" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#71717a', fontSize: 10 }} />
                <Radar
                  name={selectedTeam}
                  dataKey="value"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #27272a',
                    borderRadius: '8px',
                    color: '#ededed',
                  }}
                  formatter={(value) => [`${value}%`, '성공률']}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Corner Kick Comparison */}
        <div
          className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '250ms' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-4 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full" />
            <span className="text-[10px] font-mono text-emerald-400 tracking-[0.15em]">CORNER RANKING</span>
          </div>
          <h2 className="text-xl font-display font-bold text-white mb-4">코너킥 성공률 순위</h2>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cornerComparisonData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis type="number" domain={[0, 60]} stroke="#71717a" />
                <YAxis type="category" dataKey="name" stroke="#a1a1aa" width={90} tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #27272a',
                    borderRadius: '8px',
                    color: '#ededed',
                  }}
                  formatter={(value, name, props) => [`${value}%`, props.payload.fullName]}
                />
                <Bar dataKey="rate" radius={[0, 4, 4, 0]}>
                  {cornerComparisonData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.fullName === selectedTeam ? '#3b82f6' : '#4b5563'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Stats Table */}
      {data && (
        <div
          className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '300ms' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-4 bg-gradient-to-b from-orange-400 to-yellow-400 rounded-full" />
            <span className="text-[10px] font-mono text-orange-400 tracking-[0.15em]">DETAILED STATS</span>
          </div>
          <h2 className="text-xl font-display font-bold text-white mb-4">세트피스 상세 통계</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left py-3 px-4 text-zinc-500 text-xs font-mono">TYPE</th>
                  <th className="text-center py-3 px-4 text-zinc-500 text-xs font-mono">ATTEMPTS</th>
                  <th className="text-center py-3 px-4 text-zinc-500 text-xs font-mono">SUCCESS</th>
                  <th className="text-center py-3 px-4 text-zinc-500 text-xs font-mono">RATE</th>
                  <th className="text-center py-3 px-4 text-zinc-500 text-xs font-mono">LEAGUE AVG</th>
                  <th className="text-center py-3 px-4 text-zinc-500 text-xs font-mono">DIFF</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: '코너킥', data: data.corners, avg: 35.2 },
                  { name: '프리킥', data: data.freekicks, avg: 78.5 },
                  { name: '쓰로인', data: data.throwins, avg: 82.3 },
                  { name: '골킥', data: data.goalkicks, avg: 81.8 },
                ].map((item) => {
                  const diff = item.data.success_rate - item.avg;
                  return (
                    <tr key={item.name} className="border-b border-zinc-800/50 hover:bg-zinc-900/50 transition-colors">
                      <td className="py-4 px-4 font-display font-bold text-white">{item.name}</td>
                      <td className="text-center py-4 px-4 text-zinc-300 font-mono">{item.data.total}</td>
                      <td className="text-center py-4 px-4 text-emerald-400 font-mono">{item.data.success}</td>
                      <td className="text-center py-4 px-4 text-white font-display font-bold">{item.data.success_rate}%</td>
                      <td className="text-center py-4 px-4 text-zinc-600 font-mono">{item.avg}%</td>
                      <td className="text-center py-4 px-4">
                        <span className={`font-mono font-bold ${diff > 0 ? 'text-emerald-400' : diff < 0 ? 'text-red-400' : 'text-zinc-400'}`}>
                          {diff > 0 ? '+' : ''}{diff.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="mt-6 bg-zinc-900/70 rounded-xl p-5 border border-zinc-800/50">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center border border-blue-500/30">
                <TrendingUp className="w-5 h-5 text-blue-400" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-4 bg-gradient-to-b from-blue-400 to-cyan-400 rounded-full" />
                <span className="text-[10px] font-mono text-blue-400 tracking-[0.15em]">SUMMARY ANALYSIS</span>
              </div>
            </div>
            <h3 className="font-display font-bold text-white mb-2">세트피스 종합 분석</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {selectedTeam}은(는) 총 <span className="text-white font-mono font-bold">{data.total_setpieces}회</span>의 세트피스를 시도했으며,
              {data.corners.success_rate > 35 ?
                ` 코너킥 성공률이 리그 평균 이상으로 코너킥 상황에서 효과적인 플레이를 보여주고 있습니다.` :
                ` 코너킥 성공률 개선이 필요합니다.`
              }
              {data.freekicks.success_rate > 80 && ' 프리킥 연결력이 뛰어납니다.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
