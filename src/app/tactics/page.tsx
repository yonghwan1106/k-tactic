'use client';

import { useState } from 'react';
import teamsData from '@/data/teams.json';
import { Swords, Shield, Zap, Target, TrendingUp, AlertTriangle, Layers, Grid3X3 } from 'lucide-react';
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

  // 전술 매칭 분석
  const analyzeTacticalMatch = () => {
    if (!homeMetrics || !awayMetrics) return null;

    const analysis = {
      homeAdvantages: [] as string[],
      awayAdvantages: [] as string[],
      keyBattles: [] as { area: string; homeValue: number; awayValue: number; winner: string }[],
      recommendation: '',
    };

    // 패스 성공률 비교
    if (homeMetrics.pass_success_rate > awayMetrics.pass_success_rate + 1) {
      analysis.homeAdvantages.push('패스 연결력에서 우위');
    } else if (awayMetrics.pass_success_rate > homeMetrics.pass_success_rate + 1) {
      analysis.awayAdvantages.push('패스 연결력에서 우위');
    }

    // 슈팅 결정력 비교
    if (homeMetrics.shot_conversion > awayMetrics.shot_conversion + 1) {
      analysis.homeAdvantages.push('슈팅 결정력 우세');
    } else if (awayMetrics.shot_conversion > homeMetrics.shot_conversion + 1) {
      analysis.awayAdvantages.push('슈팅 결정력 우세');
    }

    // 태클 성공률 비교
    if (homeMetrics.tackle_success_rate > awayMetrics.tackle_success_rate + 1) {
      analysis.homeAdvantages.push('수비 태클 능력 우위');
    } else if (awayMetrics.tackle_success_rate > homeMetrics.tackle_success_rate + 1) {
      analysis.awayAdvantages.push('수비 태클 능력 우위');
    }

    // 인터셉트 비교
    if (homeMetrics.interceptions > awayMetrics.interceptions + 50) {
      analysis.homeAdvantages.push('중원 장악력 우세');
    } else if (awayMetrics.interceptions > homeMetrics.interceptions + 50) {
      analysis.awayAdvantages.push('중원 장악력 우세');
    }

    // 핵심 대결 포인트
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

    // 전술 추천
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

  // 레이더 차트 데이터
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
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">전술 매칭 시뮬레이션</h1>
        <p className="text-gray-400">두 팀의 전술적 특성을 비교하고 승부 포인트를 분석합니다</p>
      </div>

      {/* Team Selection */}
      <div className="stat-card rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-6">매치업 설정</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Home Team */}
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-3">홈팀</p>
            <select
              value={homeTeam}
              onChange={(e) => { setHomeTeam(e.target.value); setShowAnalysis(false); }}
              className="w-full px-4 py-3 bg-[#0d0d0d] border border-blue-500 rounded-lg text-white text-center font-medium focus:outline-none"
            >
              {teamsData.standings.map(team => (
                <option key={team.team} value={team.team} disabled={team.team === awayTeam}>
                  {team.team}
                </option>
              ))}
            </select>
            <div className="mt-4 w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-2xl font-bold">
              {homeTeam.charAt(0)}
            </div>
            {homeStanding && (
              <p className="text-gray-500 text-sm mt-2">리그 {homeStanding.rank}위 | 승점 {homeStanding.points}</p>
            )}
          </div>

          {/* VS */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Swords className="w-8 h-8 text-white" />
            </div>
            <p className="text-2xl font-bold text-gray-500 mt-2">VS</p>
          </div>

          {/* Away Team */}
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-3">원정팀</p>
            <select
              value={awayTeam}
              onChange={(e) => { setAwayTeam(e.target.value); setShowAnalysis(false); }}
              className="w-full px-4 py-3 bg-[#0d0d0d] border border-red-500 rounded-lg text-white text-center font-medium focus:outline-none"
            >
              {teamsData.standings.map(team => (
                <option key={team.team} value={team.team} disabled={team.team === homeTeam}>
                  {team.team}
                </option>
              ))}
            </select>
            <div className="mt-4 w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-2xl font-bold">
              {awayTeam.charAt(0)}
            </div>
            {awayStanding && (
              <p className="text-gray-500 text-sm mt-2">리그 {awayStanding.rank}위 | 승점 {awayStanding.points}</p>
            )}
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => setShowAnalysis(true)}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2 mx-auto"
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
          <div className="stat-card rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">3D 포메이션 비교</h2>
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
          <div className="stat-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">전술 DNA 비교</h2>
              <div className="flex items-center gap-2 bg-zinc-800 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('2d')}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    viewMode === '2d'
                      ? 'bg-emerald-500 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                  2D
                </button>
                <button
                  onClick={() => setViewMode('3d')}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    viewMode === '3d'
                      ? 'bg-emerald-500 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Layers className="w-4 h-4" />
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
          <div className="stat-card rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">핵심 대결 포인트</h2>
            <div className="space-y-4">
              {analysis.keyBattles.map((battle) => (
                <div key={battle.area} className="bg-[#0d0d0d] rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-400 text-sm w-20">{homeTeam.split(' ')[0]}</span>
                    <span className="font-bold text-white">{battle.area}</span>
                    <span className="text-gray-400 text-sm w-20 text-right">{awayTeam.split(' ')[0]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-blue-400 font-medium w-16 text-right">{battle.homeValue.toFixed(1)}</span>
                    <div className="flex-1 h-3 bg-[#27272a] rounded-full overflow-hidden flex">
                      <div
                        className="h-full bg-blue-500 transition-all duration-500"
                        style={{ width: `${(battle.homeValue / (battle.homeValue + battle.awayValue)) * 100}%` }}
                      />
                      <div
                        className="h-full bg-red-500 transition-all duration-500"
                        style={{ width: `${(battle.awayValue / (battle.homeValue + battle.awayValue)) * 100}%` }}
                      />
                    </div>
                    <span className="text-red-400 font-medium w-16">{battle.awayValue.toFixed(1)}</span>
                  </div>
                  <p className="text-center mt-2 text-sm">
                    <span className={battle.winner === homeTeam ? 'text-blue-400' : 'text-red-400'}>
                      {battle.winner.split(' ')[0]} 우세
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Advantages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="stat-card rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="font-bold text-white">{homeTeam} 강점</h3>
              </div>
              {analysis.homeAdvantages.length > 0 ? (
                <ul className="space-y-2">
                  {analysis.homeAdvantages.map((adv, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-300">
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                      {adv}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">뚜렷한 강점 영역 없음</p>
              )}
            </div>

            <div className="stat-card rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="font-bold text-white">{awayTeam} 강점</h3>
              </div>
              {analysis.awayAdvantages.length > 0 ? (
                <ul className="space-y-2">
                  {analysis.awayAdvantages.map((adv, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-300">
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                      {adv}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">뚜렷한 강점 영역 없음</p>
              )}
            </div>
          </div>

          {/* Recommendation */}
          <div className="stat-card rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="font-bold text-white">AI 전술 분석 결과</h3>
            </div>
            <p className="text-gray-300 text-lg">{analysis.recommendation}</p>
          </div>
        </>
      )}
    </div>
  );
}
