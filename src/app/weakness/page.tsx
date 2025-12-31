'use client';

import { useState } from 'react';
import teamsData from '@/data/teams.json';
import heatmapData from '@/data/heatmaps.json';
import FieldHeatmap from '@/components/FieldHeatmap';
import { Field3D } from '@/components/3d';
import { AlertTriangle, Shield, Target, TrendingDown, Layers, Grid3X3 } from 'lucide-react';

export default function WeaknessPage() {
  const [selectedTeam, setSelectedTeam] = useState('울산 HD FC');
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('3d');

  const getTeamMetrics = (teamName: string) => {
    return teamsData.metrics.find(m => m.team === teamName);
  };

  const getTeamStanding = (teamName: string) => {
    return teamsData.standings.find(s => s.team === teamName);
  };

  const getHeatmapData = (teamName: string): number[][] => {
    // 팀명 매핑 (JSON 키와 매칭)
    const teamKeyMap: { [key: string]: string } = {
      '울산 HD FC': '울산 HD FC',
      '김천 상무': '김천 상무 프로축구단',
      '강원FC': '강원FC',
      '포항 스틸러스': '포항 스틸러스',
      'FC서울': 'FC서울',
      '수원FC': '수원FC',
      '광주FC': '광주FC',
      '제주SK FC': '제주SK FC',
      '대구FC': '대구FC',
      '전북 현대': '전북 현대 모터스',
      '대전 하나': '대전 하나 시티즌',
      '인천 유나이티드': '인천 유나이티드',
    };

    const key = teamKeyMap[teamName] || teamName;
    return (heatmapData as { [key: string]: number[][] })[key] || Array(7).fill(Array(10).fill(50));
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

  // 히트맵에서 약점 구역 분석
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
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">약점 탐지</h1>
        <p className="text-gray-400">상대팀의 전술적 약점을 AI가 자동으로 분석합니다</p>
      </div>

      {/* Team Selection */}
      <div className="stat-card rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">분석할 팀 선택</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {teamsData.standings.map((team) => (
            <button
              key={team.team}
              onClick={() => setSelectedTeam(team.team)}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                selectedTeam === team.team
                  ? 'bg-blue-500 text-white'
                  : 'bg-[#0d0d0d] text-gray-400 border border-[#27272a] hover:border-gray-500'
              }`}
            >
              {team.team.replace(' 프로축구단', '').replace(' FC', '').replace(' HD', '')}
            </button>
          ))}
        </div>
      </div>

      {/* Team Overview */}
      {standing && (
        <div className="stat-card rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">{selectedTeam} 시즌 현황</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-[#0d0d0d] rounded-lg p-4 text-center">
              <p className="text-gray-400 text-sm mb-1">순위</p>
              <p className="text-3xl font-bold text-white">{standing.rank}<span className="text-sm text-gray-500">위</span></p>
            </div>
            <div className="bg-[#0d0d0d] rounded-lg p-4 text-center">
              <p className="text-gray-400 text-sm mb-1">승점</p>
              <p className="text-3xl font-bold text-blue-400">{standing.points}</p>
            </div>
            <div className="bg-[#0d0d0d] rounded-lg p-4 text-center">
              <p className="text-gray-400 text-sm mb-1">득점</p>
              <p className="text-3xl font-bold text-emerald-400">{standing.goals_for}</p>
            </div>
            <div className="bg-[#0d0d0d] rounded-lg p-4 text-center">
              <p className="text-gray-400 text-sm mb-1">실점</p>
              <p className="text-3xl font-bold text-red-400">{standing.goals_against}</p>
            </div>
            <div className="bg-[#0d0d0d] rounded-lg p-4 text-center">
              <p className="text-gray-400 text-sm mb-1">득실차</p>
              <p className={`text-3xl font-bold ${standing.goal_diff > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {standing.goal_diff > 0 ? '+' : ''}{standing.goal_diff}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Real Heatmap */}
      <div className="stat-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">액션 히트맵</h2>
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
          <FieldHeatmap data={getHeatmapData(selectedTeam)} teamName={selectedTeam} />
        ) : (
          <Field3D data={getHeatmapData(selectedTeam)} teamName={selectedTeam} />
        )}

        {/* Zone Analysis */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="bg-[#0d0d0d] rounded-lg p-4 text-center">
            <p className="text-gray-400 text-sm mb-1">좌측 활동</p>
            <p className="text-2xl font-bold text-blue-400">{zoneAnalysis.leftPct}%</p>
          </div>
          <div className="bg-[#0d0d0d] rounded-lg p-4 text-center">
            <p className="text-gray-400 text-sm mb-1">중앙 활동</p>
            <p className="text-2xl font-bold text-emerald-400">{zoneAnalysis.centerPct}%</p>
          </div>
          <div className="bg-[#0d0d0d] rounded-lg p-4 text-center">
            <p className="text-gray-400 text-sm mb-1">우측 활동</p>
            <p className="text-2xl font-bold text-purple-400">{zoneAnalysis.rightPct}%</p>
          </div>
        </div>
        <p className="text-gray-500 text-sm mt-4 text-center">
          * 579,306건의 실제 이벤트 데이터 기반 분석
        </p>
      </div>

      {/* Weakness Analysis */}
      <div className="stat-card rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
            <TrendingDown className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">AI 약점 분석 결과</h2>
            <p className="text-gray-400 text-sm">리그 평균과 비교하여 취약 지표를 도출합니다</p>
          </div>
        </div>

        {weaknesses.length > 0 ? (
          <div className="space-y-4">
            {weaknesses.map((weakness, index) => (
              <div key={index} className="bg-[#0d0d0d] rounded-lg p-4 border-l-4 border-orange-500">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    weakness.color === 'red' ? 'bg-red-500/20' :
                    weakness.color === 'orange' ? 'bg-orange-500/20' :
                    'bg-yellow-500/20'
                  }`}>
                    <weakness.icon className={`w-5 h-5 ${
                      weakness.color === 'red' ? 'text-red-400' :
                      weakness.color === 'orange' ? 'text-orange-400' :
                      'text-yellow-400'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-white">{weakness.type}</h3>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-red-400">{weakness.value.toFixed(1)}%</span>
                        <span className="text-gray-500">vs 리그 평균</span>
                        <span className="text-gray-400">{weakness.avg.toFixed(1)}%</span>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm">{weakness.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <Shield className="w-8 h-8 text-emerald-400" />
            </div>
            <p className="text-white font-medium">뚜렷한 약점이 발견되지 않았습니다</p>
            <p className="text-gray-500 text-sm mt-1">이 팀은 전반적으로 균형 잡힌 전술을 구사합니다</p>
          </div>
        )}
      </div>
    </div>
  );
}
