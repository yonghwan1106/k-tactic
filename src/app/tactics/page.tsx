'use client';

import { useState, useEffect } from 'react';
import teamsData from '@/data/teams.json';
import { Swords, Shield, Zap, Target, TrendingUp, AlertTriangle, Layers, Grid3X3, Sparkles, ChevronDown } from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { Formation3D, RadarChart3D } from '@/components/3d';

export default function TacticsPage() {
  const [homeTeam, setHomeTeam] = useState('울산 HD FC');
  const [awayTeam, setAwayTeam] = useState('FC서울');
  const [showAnalysis, setShowAnalysis] = useState(false);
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

  const homeMetrics = getTeamMetrics(homeTeam);
  const awayMetrics = getTeamMetrics(awayTeam);
  const homeStanding = getTeamStanding(homeTeam);
  const awayStanding = getTeamStanding(awayTeam);

  const analyzeTacticalMatch = () => {
    if (!homeMetrics || !awayMetrics) return null;

    const analysis = {
      homeAdvantages: [] as string[],
      awayAdvantages: [] as string[],
      keyBattles: [] as { area: string; homeValue: number; awayValue: number; winner: string }[],
      recommendation: '',
    };

    if (homeMetrics.pass_success_rate > awayMetrics.pass_success_rate + 1) {
      analysis.homeAdvantages.push('패스 연결력에서 우위');
    } else if (awayMetrics.pass_success_rate > homeMetrics.pass_success_rate + 1) {
      analysis.awayAdvantages.push('패스 연결력에서 우위');
    }

    if (homeMetrics.shot_conversion > awayMetrics.shot_conversion + 1) {
      analysis.homeAdvantages.push('슈팅 결정력 우세');
    } else if (awayMetrics.shot_conversion > homeMetrics.shot_conversion + 1) {
      analysis.awayAdvantages.push('슈팅 결정력 우세');
    }

    if (homeMetrics.tackle_success_rate > awayMetrics.tackle_success_rate + 1) {
      analysis.homeAdvantages.push('수비 태클 능력 우위');
    } else if (awayMetrics.tackle_success_rate > homeMetrics.tackle_success_rate + 1) {
      analysis.awayAdvantages.push('수비 태클 능력 우위');
    }

    if (homeMetrics.interceptions > awayMetrics.interceptions + 50) {
      analysis.homeAdvantages.push('중원 장악력 우세');
    } else if (awayMetrics.interceptions > homeMetrics.interceptions + 50) {
      analysis.awayAdvantages.push('중원 장악력 우세');
    }

    analysis.keyBattles = [
      {
        area: '빌드업',
        homeValue: homeMetrics.pass_success_rate,
        awayValue: awayMetrics.pass_success_rate,
        winner: homeMetrics.pass_success_rate >= awayMetrics.pass_success_rate ? homeTeam : awayTeam,
      },
      {
        area: '결정력',
        homeValue: homeMetrics.shot_conversion,
        awayValue: awayMetrics.shot_conversion,
        winner: homeMetrics.shot_conversion >= awayMetrics.shot_conversion ? homeTeam : awayTeam,
      },
      {
        area: '수비력',
        homeValue: homeMetrics.tackle_success_rate,
        awayValue: awayMetrics.tackle_success_rate,
        winner: homeMetrics.tackle_success_rate >= awayMetrics.tackle_success_rate ? homeTeam : awayTeam,
      },
      {
        area: '압박',
        homeValue: homeMetrics.interceptions / 10,
        awayValue: awayMetrics.interceptions / 10,
        winner: homeMetrics.interceptions >= awayMetrics.interceptions ? homeTeam : awayTeam,
      },
    ];

    const homeWins = analysis.keyBattles.filter(b => b.winner === homeTeam).length;
    if (homeWins >= 3) {
      analysis.recommendation = `${homeTeam}이 전술적 우위에 있습니다. ${awayTeam}은 역습 중심의 전술이 필요합니다.`;
    } else if (homeWins <= 1) {
      analysis.recommendation = `${awayTeam}이 전술적 우위에 있습니다. ${homeTeam}은 홈 어드밴티지를 활용한 적극적인 압박이 필요합니다.`;
    } else {
      analysis.recommendation = `두 팀이 균형 잡힌 전력을 보유하고 있습니다. 세트피스와 개인 능력이 승부를 가를 수 있습니다.`;
    }

    return analysis;
  };

  const analysis = showAnalysis ? analyzeTacticalMatch() : null;

  const radarData = homeMetrics && awayMetrics ? [
    { subject: '패스', [homeTeam]: homeMetrics.pass_success_rate, [awayTeam]: awayMetrics.pass_success_rate },
    { subject: '전진패스', [homeTeam]: homeMetrics.forward_pass_rate * 1.5, [awayTeam]: awayMetrics.forward_pass_rate * 1.5 },
    { subject: '결정력', [homeTeam]: homeMetrics.shot_conversion * 5, [awayTeam]: awayMetrics.shot_conversion * 5 },
    { subject: '태클', [homeTeam]: homeMetrics.tackle_success_rate * 2, [awayTeam]: awayMetrics.tackle_success_rate * 2 },
    { subject: '공격성', [homeTeam]: homeMetrics.attack_zone_pct * 3, [awayTeam]: awayMetrics.attack_zone_pct * 3 },
  ] : [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className={`flex items-start justify-between ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-purple-500 to-transparent" />
            <span className="text-xs font-mono text-purple-400 tracking-[0.2em]">TACTICAL MATCHING — SIMULATION</span>
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-display font-black tracking-tight">
              <span className="gradient-text">전술 매칭</span>
              <span className="text-white ml-3">시뮬레이션</span>
            </h1>
            <p className="text-zinc-400">
              두 팀의 전술적 특성을 비교하고 승부 포인트를 분석합니다
              <span className="inline-flex items-center gap-1 ml-2 text-purple-400">
                <Sparkles className="w-4 h-4" />
                AI 분석
              </span>
            </p>
          </div>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30">
          <Swords className="w-7 h-7 text-purple-400" />
        </div>
      </div>

      {/* Team Selection */}
      <div
        className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '100ms' }}
      >
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1 h-4 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full" />
          <span className="text-[10px] font-mono text-purple-400 tracking-[0.15em]">MATCHUP SETUP</span>
        </div>
        <h2 className="text-lg font-display font-bold text-white mb-6">매치업 설정</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Home Team */}
          <div className="text-center">
            <p className="text-zinc-500 text-xs font-mono mb-3">HOME</p>
            <div className="relative">
              <select
                value={homeTeam}
                onChange={(e) => { setHomeTeam(e.target.value); setShowAnalysis(false); }}
                className="w-full px-4 py-3 bg-zinc-900/80 border border-blue-500/50 rounded-xl text-white text-center font-medium focus:outline-none focus:border-blue-400 appearance-none cursor-pointer"
              >
                {teamsData.standings.map(team => (
                  <option key={team.team} value={team.team} disabled={team.team === awayTeam}>
                    {team.team}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
            </div>
            <div className="mt-4 w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-2xl font-display font-black shadow-lg shadow-blue-500/25 border border-blue-400/30">
              {homeTeam.charAt(0)}
            </div>
            {homeStanding && (
              <p className="text-zinc-600 text-xs font-mono mt-3">RANK {homeStanding.rank} | PTS {homeStanding.points}</p>
            )}
          </div>

          {/* VS */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30">
              <Swords className="w-8 h-8 text-purple-400" />
            </div>
            <p className="text-2xl font-display font-black text-zinc-600 mt-3">VS</p>
          </div>

          {/* Away Team */}
          <div className="text-center">
            <p className="text-zinc-500 text-xs font-mono mb-3">AWAY</p>
            <div className="relative">
              <select
                value={awayTeam}
                onChange={(e) => { setAwayTeam(e.target.value); setShowAnalysis(false); }}
                className="w-full px-4 py-3 bg-zinc-900/80 border border-red-500/50 rounded-xl text-white text-center font-medium focus:outline-none focus:border-red-400 appearance-none cursor-pointer"
              >
                {teamsData.standings.map(team => (
                  <option key={team.team} value={team.team} disabled={team.team === homeTeam}>
                    {team.team}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
            </div>
            <div className="mt-4 w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-2xl font-display font-black shadow-lg shadow-red-500/25 border border-red-400/30">
              {awayTeam.charAt(0)}
            </div>
            {awayStanding && (
              <p className="text-zinc-600 text-xs font-mono mt-3">RANK {awayStanding.rank} | PTS {awayStanding.points}</p>
            )}
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => setShowAnalysis(true)}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-display font-bold rounded-xl hover:opacity-90 transition-all flex items-center gap-2 mx-auto shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40"
          >
            <Zap className="w-5 h-5" />
            전술 매칭 분석 시작
          </button>
        </div>
      </div>

      {/* Analysis Result */}
      {showAnalysis && analysis && (
        <>
          {/* 3D Formation View */}
          <div
            className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '150ms' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-4 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full" />
              <span className="text-[10px] font-mono text-emerald-400 tracking-[0.15em]">3D FORMATION</span>
            </div>
            <h2 className="text-xl font-display font-bold text-white mb-4">3D 포메이션 비교</h2>
            <Formation3D
              homeTeam={homeTeam}
              awayTeam={awayTeam}
              homeFormation="4-3-3"
              awayFormation="4-3-3"
              homeColor="#3b82f6"
              awayColor="#ef4444"
            />
          </div>

          {/* Radar Comparison */}
          <div
            className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '200ms' }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-4 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full" />
                  <span className="text-[10px] font-mono text-blue-400 tracking-[0.15em]">TACTICAL DNA COMPARISON</span>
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
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                    <PolarGrid stroke="#27272a" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#71717a', fontSize: 10 }} />
                    <Radar name={homeTeam} dataKey={homeTeam} stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} strokeWidth={2} />
                    <Radar name={awayTeam} dataKey={awayTeam} stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} strokeWidth={2} />
                    <Legend formatter={(value) => <span style={{ color: '#ededed' }}>{value}</span>} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1a1a1a',
                        border: '1px solid #27272a',
                        borderRadius: '8px',
                        color: '#ededed',
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <RadarChart3D
                teams={[
                  {
                    name: homeTeam,
                    color: '#3b82f6',
                    data: [
                      { axis: '패스', value: homeMetrics?.pass_success_rate || 0 },
                      { axis: '전진패스', value: (homeMetrics?.forward_pass_rate || 0) * 1.5 },
                      { axis: '결정력', value: (homeMetrics?.shot_conversion || 0) * 5 },
                      { axis: '태클', value: (homeMetrics?.tackle_success_rate || 0) * 2 },
                      { axis: '공격성', value: (homeMetrics?.attack_zone_pct || 0) * 3 },
                    ],
                  },
                  {
                    name: awayTeam,
                    color: '#ef4444',
                    data: [
                      { axis: '패스', value: awayMetrics?.pass_success_rate || 0 },
                      { axis: '전진패스', value: (awayMetrics?.forward_pass_rate || 0) * 1.5 },
                      { axis: '결정력', value: (awayMetrics?.shot_conversion || 0) * 5 },
                      { axis: '태클', value: (awayMetrics?.tackle_success_rate || 0) * 2 },
                      { axis: '공격성', value: (awayMetrics?.attack_zone_pct || 0) * 3 },
                    ],
                  },
                ]}
                title=""
              />
            )}
          </div>

          {/* Key Battles */}
          <div
            className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '250ms' }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-4 bg-gradient-to-b from-orange-400 to-yellow-400 rounded-full" />
              <span className="text-[10px] font-mono text-orange-400 tracking-[0.15em]">KEY BATTLES</span>
            </div>
            <h2 className="text-xl font-display font-bold text-white mb-6">핵심 대결 포인트</h2>
            <div className="space-y-4">
              {analysis.keyBattles.map((battle, index) => (
                <div
                  key={battle.area}
                  className="bg-zinc-900/70 rounded-xl p-4 border border-zinc-800/50 hover-lift transition-all"
                  style={{ animationDelay: `${300 + index * 50}ms` }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-zinc-400 text-sm font-mono w-24">{homeTeam.split(' ')[0]}</span>
                    <span className="font-display font-bold text-white">{battle.area}</span>
                    <span className="text-zinc-400 text-sm font-mono w-24 text-right">{awayTeam.split(' ')[0]}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-blue-400 font-mono font-bold w-16 text-right">{battle.homeValue.toFixed(1)}</span>
                    <div className="flex-1 h-3 bg-zinc-800 rounded-full overflow-hidden flex">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-500"
                        style={{ width: `${(battle.homeValue / (battle.homeValue + battle.awayValue)) * 100}%` }}
                      />
                      <div
                        className="h-full bg-gradient-to-l from-red-500 to-red-400 transition-all duration-500"
                        style={{ width: `${(battle.awayValue / (battle.homeValue + battle.awayValue)) * 100}%` }}
                      />
                    </div>
                    <span className="text-red-400 font-mono font-bold w-16">{battle.awayValue.toFixed(1)}</span>
                  </div>
                  <p className="text-center mt-3">
                    <span className={`text-sm font-medium ${battle.winner === homeTeam ? 'text-blue-400' : 'text-red-400'}`}>
                      {battle.winner.split(' ')[0]} 우세
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Advantages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 hover-lift ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '300ms' }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center border border-blue-500/30">
                  <Shield className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-3 bg-blue-400 rounded-full" />
                    <span className="text-[10px] font-mono text-blue-400 tracking-[0.15em]">HOME ADVANTAGE</span>
                  </div>
                  <h3 className="font-display font-bold text-white">{homeTeam} 강점</h3>
                </div>
              </div>
              {analysis.homeAdvantages.length > 0 ? (
                <ul className="space-y-3">
                  {analysis.homeAdvantages.map((adv, i) => (
                    <li key={i} className="flex items-center gap-3 text-zinc-300">
                      <div className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                      </div>
                      {adv}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-zinc-500">뚜렷한 강점 영역 없음</p>
              )}
            </div>

            <div
              className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 hover-lift ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '350ms' }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center border border-red-500/30">
                  <Target className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-3 bg-red-400 rounded-full" />
                    <span className="text-[10px] font-mono text-red-400 tracking-[0.15em]">AWAY ADVANTAGE</span>
                  </div>
                  <h3 className="font-display font-bold text-white">{awayTeam} 강점</h3>
                </div>
              </div>
              {analysis.awayAdvantages.length > 0 ? (
                <ul className="space-y-3">
                  {analysis.awayAdvantages.map((adv, i) => (
                    <li key={i} className="flex items-center gap-3 text-zinc-300">
                      <div className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                      </div>
                      {adv}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-zinc-500">뚜렷한 강점 영역 없음</p>
              )}
            </div>
          </div>

          {/* Recommendation */}
          <div
            className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '400ms' }}
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30">
                <AlertTriangle className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-4 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full" />
                  <span className="text-[10px] font-mono text-purple-400 tracking-[0.15em]">AI TACTICAL ANALYSIS</span>
                </div>
                <h3 className="font-display font-bold text-white text-lg">AI 전술 분석 결과</h3>
              </div>
            </div>
            <p className="text-zinc-300 text-lg leading-relaxed">{analysis.recommendation}</p>
          </div>
        </>
      )}
    </div>
  );
}
