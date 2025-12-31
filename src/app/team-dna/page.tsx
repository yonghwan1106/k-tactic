'use client';

import { useState } from 'react';
import TeamRadarChart from '@/components/TeamRadarChart';
import teamsData from '@/data/teams.json';
import { Check, Layers, Grid3X3 } from 'lucide-react';
import { RadarChart3D } from '@/components/3d';

const TEAM_COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b'];

export default function TeamDNAPage() {
  const [selectedTeams, setSelectedTeams] = useState<string[]>(['울산 HD FC', '김천 상무']);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('3d');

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
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">팀 DNA 분석</h1>
        <p className="text-gray-400">각 팀의 전술적 특성을 레이더 차트로 비교 분석합니다</p>
      </div>

      {/* Team Selection */}
      <div className="stat-card rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">비교할 팀 선택 (최대 4팀)</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {teamsData.standings.map((team) => (
            <button
              key={team.team}
              onClick={() => toggleTeam(team.team)}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                selectedTeams.includes(team.team)
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500'
                  : 'bg-[#0d0d0d] text-gray-400 border border-[#27272a] hover:border-gray-500'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                {selectedTeams.includes(team.team) && <Check className="w-4 h-4" />}
                <span>{team.team.replace(' 프로축구단', '').replace(' FC', '').replace(' HD', '')}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Radar Chart */}
      <div className="stat-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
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
        {selectedTeams.map((teamName) => {
          const metrics = getMetrics(teamName);
          if (!metrics) return null;

          return (
            <div key={teamName} className="stat-card rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">{teamName}</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">패스 성공률</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-[#27272a] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${metrics.pass_success_rate}%` }}
                      />
                    </div>
                    <span className="text-white font-medium w-16 text-right">{metrics.pass_success_rate}%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">전진 패스 비율</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-[#27272a] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${metrics.forward_pass_rate}%` }}
                      />
                    </div>
                    <span className="text-white font-medium w-16 text-right">{metrics.forward_pass_rate}%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">슈팅 결정력</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-[#27272a] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-purple-500 rounded-full"
                        style={{ width: `${metrics.shot_conversion * 5}%` }}
                      />
                    </div>
                    <span className="text-white font-medium w-16 text-right">{metrics.shot_conversion}%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">태클 성공률</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-[#27272a] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-orange-500 rounded-full"
                        style={{ width: `${metrics.tackle_success_rate * 2}%` }}
                      />
                    </div>
                    <span className="text-white font-medium w-16 text-right">{metrics.tackle_success_rate}%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">인터셉트</span>
                  <span className="text-white font-medium">{metrics.interceptions}회</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
