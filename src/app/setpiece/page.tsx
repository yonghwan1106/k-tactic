'use client';

import { useState } from 'react';
import teamsData from '@/data/teams.json';
import setpieceData from '@/data/setpieces.json';
import { Flag, Target, CircleDot, Goal, TrendingUp } from 'lucide-react';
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
  Legend,
} from 'recharts';

const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export default function SetPiecePage() {
  const [selectedTeam, setSelectedTeam] = useState('울산 HD FC');

  const getSetPieceData = (teamName: string) => {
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
    return (setpieceData as any)[key];
  };

  const data = getSetPieceData(selectedTeam);

  // 팀별 코너킥 성공률 비교
  const cornerComparisonData = teamsData.standings.map(team => {
    const spData = getSetPieceData(team.team);
    return {
      name: team.team.replace(' FC', '').replace(' HD', '').replace(' 프로축구단', '').substring(0, 4),
      fullName: team.team,
      rate: spData?.corners?.success_rate || 0,
    };
  }).sort((a, b) => b.rate - a.rate);

  // 레이더 차트 데이터
  const radarData = data ? [
    { subject: '코너킥', value: data.corners.success_rate, fullMark: 100 },
    { subject: '프리킥', value: data.freekicks.success_rate, fullMark: 100 },
    { subject: '쓰로인', value: data.throwins.success_rate, fullMark: 100 },
    { subject: '골킥', value: data.goalkicks.success_rate, fullMark: 100 },
  ] : [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">세트피스 분석</h1>
        <p className="text-gray-400">코너킥, 프리킥, 쓰로인 등 세트피스 성공 패턴 분석</p>
      </div>

      {/* Team Selection */}
      <div className="stat-card rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">팀 선택</h2>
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

      {/* Stats Overview */}
      {data && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="stat-card rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Flag className="w-5 h-5 text-blue-400" />
              </div>
              <span className="text-gray-400 text-sm">코너킥</span>
            </div>
            <p className="text-3xl font-bold text-white">{data.corners.total}</p>
            <p className="text-sm text-emerald-400 mt-1">성공률 {data.corners.success_rate}%</p>
          </div>

          <div className="stat-card rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-gray-400 text-sm">프리킥</span>
            </div>
            <p className="text-3xl font-bold text-white">{data.freekicks.total}</p>
            <p className="text-sm text-emerald-400 mt-1">성공률 {data.freekicks.success_rate}%</p>
          </div>

          <div className="stat-card rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <CircleDot className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-gray-400 text-sm">쓰로인</span>
            </div>
            <p className="text-3xl font-bold text-white">{data.throwins.total}</p>
            <p className="text-sm text-emerald-400 mt-1">성공률 {data.throwins.success_rate}%</p>
          </div>

          <div className="stat-card rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Goal className="w-5 h-5 text-orange-400" />
              </div>
              <span className="text-gray-400 text-sm">골킥</span>
            </div>
            <p className="text-3xl font-bold text-white">{data.goalkicks.total}</p>
            <p className="text-sm text-emerald-400 mt-1">성공률 {data.goalkicks.success_rate}%</p>
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <div className="stat-card rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">{selectedTeam} 세트피스 프로필</h2>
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
        <div className="stat-card rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">코너킥 성공률 순위</h2>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cornerComparisonData} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis type="number" domain={[0, 50]} stroke="#71717a" />
                <YAxis type="category" dataKey="name" stroke="#a1a1aa" width={50} />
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
        <div className="stat-card rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">세트피스 상세 통계</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#27272a]">
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">유형</th>
                  <th className="text-center py-3 px-4 text-gray-400 font-medium">총 시도</th>
                  <th className="text-center py-3 px-4 text-gray-400 font-medium">성공</th>
                  <th className="text-center py-3 px-4 text-gray-400 font-medium">성공률</th>
                  <th className="text-center py-3 px-4 text-gray-400 font-medium">리그 평균</th>
                  <th className="text-center py-3 px-4 text-gray-400 font-medium">차이</th>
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
                    <tr key={item.name} className="border-b border-[#1a1a1a]">
                      <td className="py-3 px-4 font-medium text-white">{item.name}</td>
                      <td className="text-center py-3 px-4 text-gray-300">{item.data.total}</td>
                      <td className="text-center py-3 px-4 text-emerald-400">{item.data.success}</td>
                      <td className="text-center py-3 px-4 text-white font-bold">{item.data.success_rate}%</td>
                      <td className="text-center py-3 px-4 text-gray-500">{item.avg}%</td>
                      <td className="text-center py-3 px-4">
                        <span className={`font-medium ${diff > 0 ? 'text-emerald-400' : diff < 0 ? 'text-red-400' : 'text-gray-400'}`}>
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
          <div className="mt-6 bg-[#0d0d0d] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              <span className="font-bold text-white">세트피스 종합 분석</span>
            </div>
            <p className="text-gray-400 text-sm">
              {selectedTeam}은(는) 총 <span className="text-white font-medium">{data.total_setpieces}회</span>의 세트피스를 시도했으며,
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
