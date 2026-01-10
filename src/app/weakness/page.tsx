'use client';

import { useState, useEffect } from 'react';
import teamsData from '@/data/teams.json';
import heatmapData from '@/data/heatmaps.json';
import FieldHeatmap from '@/components/FieldHeatmap';
import { Field3D } from '@/components/3d';
import { AlertTriangle, Shield, Target, TrendingDown, Layers, Grid3X3, Crosshair, Sparkles, Check } from 'lucide-react';

export default function WeaknessPage() {
  const [selectedTeam, setSelectedTeam] = useState('울산 HD FC');
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('3d');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getTeamMetrics = (teamName: string) => {
    return teamsData.metrics.find(m => m.team === teamName);
  };

  const getTeamStanding = (teamName: string) => {
    return teamsData.standings.find(s => s.team === teamName);
  };

  const getHeatmapData = (teamName: string): number[][] => {
    // teams.json과 heatmaps.json의 팀명이 일치하므로 직접 사용
    return (heatmapData as { [key: string]: number[][] })[teamName] || Array(7).fill(Array(10).fill(50));
  };

  const metrics = getTeamMetrics(selectedTeam);
  const standing = getTeamStanding(selectedTeam);

  const analyzeWeaknesses = () => {
    if (!metrics) return [];

    const weaknesses = [];
    const avgPassSuccess = teamsData.metrics.reduce((sum, m) => sum + m.pass_success_rate, 0) / 12;
    const avgShotConversion = teamsData.metrics.reduce((sum, m) => sum + m.shot_conversion, 0) / 12;
    const avgTackle = teamsData.metrics.reduce((sum, m) => sum + m.tackle_success_rate, 0) / 12;

    if (metrics.pass_success_rate < avgPassSuccess) {
      weaknesses.push({
        type: '패스 연결력',
        value: metrics.pass_success_rate,
        avg: avgPassSuccess,
        description: '패스 성공률이 리그 평균보다 낮습니다. 빌드업 과정에서 압박에 취약할 수 있습니다.',
        icon: Shield,
        color: 'orange',
      });
    }

    if (metrics.shot_conversion < avgShotConversion) {
      weaknesses.push({
        type: '결정력',
        value: metrics.shot_conversion,
        avg: avgShotConversion,
        description: '슈팅 결정력이 평균 이하입니다. 득점 기회를 효율적으로 살리지 못하고 있습니다.',
        icon: Target,
        color: 'red',
      });
    }

    if (metrics.tackle_success_rate < avgTackle) {
      weaknesses.push({
        type: '태클 성공률',
        value: metrics.tackle_success_rate,
        avg: avgTackle,
        description: '태클 성공률이 낮아 1:1 수비 상황에서 불안정합니다.',
        icon: AlertTriangle,
        color: 'yellow',
      });
    }

    return weaknesses;
  };

  const analyzeHeatmapWeakness = () => {
    const data = getHeatmapData(selectedTeam);
    const leftSide = data.reduce((sum, row) => sum + row.slice(0, 3).reduce((a, b) => a + b, 0), 0);
    const rightSide = data.reduce((sum, row) => sum + row.slice(7).reduce((a, b) => a + b, 0), 0);
    const center = data.reduce((sum, row) => sum + row.slice(3, 7).reduce((a, b) => a + b, 0), 0);

    const total = leftSide + rightSide + center;
    const leftPct = (leftSide / total * 100).toFixed(1);
    const rightPct = (rightSide / total * 100).toFixed(1);
    const centerPct = (center / total * 100).toFixed(1);

    return { leftPct, rightPct, centerPct };
  };

  const weaknesses = analyzeWeaknesses();
  const zoneAnalysis = analyzeHeatmapWeakness();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className={`flex items-start justify-between ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-red-500 to-transparent" />
            <span className="text-xs font-mono text-red-400 tracking-[0.2em]">WEAKNESS DETECTION — AI</span>
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-display font-black tracking-tight">
              <span className="gradient-text">약점</span>
              <span className="text-white ml-3">탐지</span>
            </h1>
            <p className="text-zinc-400">
              상대팀의 전술적 약점을 AI가 자동으로 분석합니다
              <span className="inline-flex items-center gap-1 ml-2 text-red-400">
                <Sparkles className="w-4 h-4" />
                실시간 분석
              </span>
            </p>
          </div>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center border border-red-500/30">
          <Crosshair className="w-7 h-7 text-red-400" />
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
        <h2 className="text-lg font-display font-bold text-white mb-4">분석할 팀 선택</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {teamsData.standings.map((team, index) => (
            <button
              key={team.team}
              onClick={() => setSelectedTeam(team.team)}
              className={`relative px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                selectedTeam === team.team
                  ? 'bg-gradient-to-r from-red-500/20 to-orange-500/20 text-red-400 border border-red-500/50 shadow-lg shadow-red-500/10'
                  : 'bg-zinc-900/50 text-zinc-400 border border-zinc-800 hover:border-zinc-600 hover:text-white'
              }`}
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <div className="flex items-center justify-center gap-2">
                {selectedTeam === team.team && (
                  <Check className="w-4 h-4 text-red-400" />
                )}
                <span>{team.team.replace(' 프로축구단', '').replace(' FC', '').replace(' HD', '')}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Team Overview */}
      {standing && (
        <div
          className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '150ms' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-4 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full" />
            <span className="text-[10px] font-mono text-purple-400 tracking-[0.15em]">SEASON STATUS</span>
          </div>
          <h2 className="text-xl font-display font-bold text-white mb-4">{selectedTeam} 시즌 현황</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-zinc-900/70 rounded-xl p-4 text-center border border-zinc-800/50">
              <p className="text-zinc-500 text-xs font-mono mb-1">RANK</p>
              <p className="text-3xl font-display font-black text-white">{standing.rank}<span className="text-sm text-zinc-500 ml-1">위</span></p>
            </div>
            <div className="bg-zinc-900/70 rounded-xl p-4 text-center border border-zinc-800/50">
              <p className="text-zinc-500 text-xs font-mono mb-1">POINTS</p>
              <p className="text-3xl font-display font-black text-blue-400">{standing.points}</p>
            </div>
            <div className="bg-zinc-900/70 rounded-xl p-4 text-center border border-zinc-800/50">
              <p className="text-zinc-500 text-xs font-mono mb-1">GOALS FOR</p>
              <p className="text-3xl font-display font-black text-emerald-400">{standing.goals_for}</p>
            </div>
            <div className="bg-zinc-900/70 rounded-xl p-4 text-center border border-zinc-800/50">
              <p className="text-zinc-500 text-xs font-mono mb-1">GOALS AGAINST</p>
              <p className="text-3xl font-display font-black text-red-400">{standing.goals_against}</p>
            </div>
            <div className="bg-zinc-900/70 rounded-xl p-4 text-center border border-zinc-800/50">
              <p className="text-zinc-500 text-xs font-mono mb-1">GOAL DIFF</p>
              <p className={`text-3xl font-display font-black ${standing.goal_diff > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {standing.goal_diff > 0 ? '+' : ''}{standing.goal_diff}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Real Heatmap */}
      <div
        className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '200ms' }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-1 h-4 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full" />
              <span className="text-[10px] font-mono text-emerald-400 tracking-[0.15em]">ACTION HEATMAP</span>
            </div>
            <h2 className="text-xl font-display font-bold text-white">액션 히트맵</h2>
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
          <FieldHeatmap data={getHeatmapData(selectedTeam)} teamName={selectedTeam} />
        ) : (
          <Field3D data={getHeatmapData(selectedTeam)} teamName={selectedTeam} />
        )}

        {/* Zone Analysis */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="bg-zinc-900/70 rounded-xl p-4 text-center border border-zinc-800/50">
            <p className="text-zinc-500 text-xs font-mono mb-1">LEFT ZONE</p>
            <p className="text-2xl font-display font-bold text-blue-400">{zoneAnalysis.leftPct}%</p>
          </div>
          <div className="bg-zinc-900/70 rounded-xl p-4 text-center border border-zinc-800/50">
            <p className="text-zinc-500 text-xs font-mono mb-1">CENTER ZONE</p>
            <p className="text-2xl font-display font-bold text-emerald-400">{zoneAnalysis.centerPct}%</p>
          </div>
          <div className="bg-zinc-900/70 rounded-xl p-4 text-center border border-zinc-800/50">
            <p className="text-zinc-500 text-xs font-mono mb-1">RIGHT ZONE</p>
            <p className="text-2xl font-display font-bold text-purple-400">{zoneAnalysis.rightPct}%</p>
          </div>
        </div>
        <p className="text-zinc-600 text-xs font-mono mt-4 text-center">
          * 579,307건의 실제 이벤트 데이터 기반 분석
        </p>
      </div>

      {/* Weakness Analysis */}
      <div
        className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '250ms' }}
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center border border-red-500/30">
            <TrendingDown className="w-6 h-6 text-red-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-4 bg-gradient-to-b from-red-400 to-orange-400 rounded-full" />
              <span className="text-[10px] font-mono text-red-400 tracking-[0.15em]">AI ANALYSIS</span>
            </div>
            <h2 className="text-xl font-display font-bold text-white">AI 약점 분석 결과</h2>
            <p className="text-zinc-500 text-sm">리그 평균과 비교하여 취약 지표를 도출합니다</p>
          </div>
        </div>

        {weaknesses.length > 0 ? (
          <div className="space-y-4">
            {weaknesses.map((weakness, index) => (
              <div
                key={index}
                className="bg-zinc-900/70 rounded-xl p-5 border-l-4 hover-lift transition-all duration-300"
                style={{
                  borderLeftColor: weakness.color === 'red' ? '#ef4444' : weakness.color === 'orange' ? '#f97316' : '#eab308',
                  animationDelay: `${300 + index * 50}ms`
                }}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    weakness.color === 'red' ? 'bg-red-500/20 border border-red-500/30' :
                    weakness.color === 'orange' ? 'bg-orange-500/20 border border-orange-500/30' :
                    'bg-yellow-500/20 border border-yellow-500/30'
                  }`}>
                    <weakness.icon className={`w-6 h-6 ${
                      weakness.color === 'red' ? 'text-red-400' :
                      weakness.color === 'orange' ? 'text-orange-400' :
                      'text-yellow-400'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display font-bold text-white text-lg">{weakness.type}</h3>
                      <div className="flex items-center gap-3 text-sm">
                        <span className="text-red-400 font-mono font-bold">{weakness.value.toFixed(1)}%</span>
                        <span className="text-zinc-600">vs</span>
                        <span className="text-zinc-400 font-mono">AVG {weakness.avg.toFixed(1)}%</span>
                      </div>
                    </div>
                    <p className="text-zinc-400 text-sm">{weakness.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center border border-emerald-500/30">
              <Shield className="w-10 h-10 text-emerald-400" />
            </div>
            <p className="text-white font-display font-bold text-lg">뚜렷한 약점이 발견되지 않았습니다</p>
            <p className="text-zinc-500 text-sm mt-2">이 팀은 전반적으로 균형 잡힌 전술을 구사합니다</p>
          </div>
        )}
      </div>
    </div>
  );
}
