'use client';

import { useState, useEffect } from 'react';
import TeamRadarChart from '@/components/TeamRadarChart';
import teamsData from '@/data/teams.json';
import { Check, Layers, Grid3X3, Radar, Sparkles } from 'lucide-react';
import { RadarChart3D } from '@/components/3d';

const TEAM_COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b'];

export default function TeamDNAPage() {
  const [selectedTeams, setSelectedTeams] = useState<string[]>(['울산 HD FC', '김천 상무']);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('3d');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTeam = (team: string) => {
    if (selectedTeams.includes(team)) {
      if (selectedTeams.length > 1) {
        setSelectedTeams(selectedTeams.filter(t => t !== team));
      }
    } else {
      if (selectedTeams.length < 4) {
        setSelectedTeams([...selectedTeams, team]);
      }
    }
  };

  const getMetrics = (teamName: string) => {
    return teamsData.metrics.find(m => m.team === teamName);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className={`flex items-start justify-between ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-emerald-500 to-transparent" />
            <span className="text-xs font-mono text-emerald-400 tracking-[0.2em]">TACTICAL DNA — ANALYSIS</span>
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-display font-black tracking-tight">
              <span className="gradient-text">팀 DNA</span>
              <span className="text-white ml-3">분석</span>
            </h1>
            <p className="text-zinc-400">
              각 팀의 전술적 특성을 레이더 차트로 비교 분석합니다
              <span className="inline-flex items-center gap-1 ml-2 text-emerald-400">
                <Sparkles className="w-4 h-4" />
                최대 4팀 비교
              </span>
            </p>
          </div>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center border border-emerald-500/30">
          <Radar className="w-7 h-7 text-emerald-400" />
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
        <h2 className="text-lg font-display font-bold text-white mb-4">비교할 팀 선택 (최대 4팀)</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {teamsData.standings.map((team, index) => (
            <button
              key={team.team}
              onClick={() => toggleTeam(team.team)}
              className={`relative px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                selectedTeams.includes(team.team)
                  ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-emerald-400 border border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                  : 'bg-zinc-900/50 text-zinc-400 border border-zinc-800 hover:border-zinc-600 hover:text-white'
              }`}
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <div className="flex items-center justify-center gap-2">
                {selectedTeams.includes(team.team) && (
                  <Check className="w-4 h-4 text-emerald-400" />
                )}
                <span>{team.team.replace(' 프로축구단', '').replace(' FC', '').replace(' HD', '')}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Radar Chart */}
      <div
        className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '200ms' }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-1 h-4 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full" />
              <span className="text-[10px] font-mono text-emerald-400 tracking-[0.15em]">RADAR COMPARISON</span>
            </div>
            <h2 className="text-xl font-display font-bold text-white">전술 DNA 비교</h2>
          </div>
          <div className="flex items-center gap-1 bg-zinc-900/80 rounded-lg p-1 border border-zinc-800">
            <button
              onClick={() => setViewMode('2d')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                viewMode === '2d'
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5" />
              2D
            </button>
            <button
              onClick={() => setViewMode('3d')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                viewMode === '3d'
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              3D
            </button>
          </div>
        </div>

        {viewMode === '2d' ? (
          <TeamRadarChart teams={teamsData.metrics} selectedTeams={selectedTeams} />
        ) : (
          <RadarChart3D
            teams={selectedTeams.map((teamName, index) => {
              const metrics = getMetrics(teamName);
              return {
                name: teamName,
                color: TEAM_COLORS[index % TEAM_COLORS.length],
                data: [
                  { axis: '패스 성공률', value: metrics?.pass_success_rate || 0 },
                  { axis: '전진 패스', value: (metrics?.forward_pass_rate || 0) * 1.5 },
                  { axis: '결정력', value: (metrics?.shot_conversion || 0) * 5 },
                  { axis: '태클', value: (metrics?.tackle_success_rate || 0) * 2 },
                  { axis: '공격 성향', value: (metrics?.attack_zone_pct || 0) * 3 },
                ],
              };
            })}
            title="팀별 전술 DNA 3D 비교"
          />
        )}
      </div>

      {/* Team Metrics Detail */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {selectedTeams.map((teamName, teamIndex) => {
          const metrics = getMetrics(teamName);
          if (!metrics) return null;

          return (
            <div
              key={teamName}
              className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 hover-lift ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${300 + teamIndex * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: TEAM_COLORS[teamIndex % TEAM_COLORS.length] }}
                />
                <h3 className="text-lg font-display font-bold text-white">{teamName}</h3>
              </div>
              <div className="space-y-4">
                {[
                  { label: '패스 성공률', value: metrics.pass_success_rate, max: 100, color: 'bg-blue-500' },
                  { label: '전진 패스 비율', value: metrics.forward_pass_rate, max: 100, color: 'bg-emerald-500' },
                  { label: '슈팅 결정력', value: metrics.shot_conversion, max: 20, color: 'bg-purple-500' },
                  { label: '태클 성공률', value: metrics.tackle_success_rate, max: 50, color: 'bg-orange-500' },
                ].map((stat) => (
                  <div key={stat.label} className="flex justify-between items-center">
                    <span className="text-zinc-400 text-sm">{stat.label}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${stat.color} rounded-full transition-all duration-500`}
                          style={{ width: `${(stat.value / stat.max) * 100}%` }}
                        />
                      </div>
                      <span className="text-white font-mono text-sm w-16 text-right">{stat.value}%</span>
                    </div>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-2 border-t border-zinc-800">
                  <span className="text-zinc-400 text-sm">인터셉트</span>
                  <span className="text-white font-display font-bold">{metrics.interceptions}회</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
