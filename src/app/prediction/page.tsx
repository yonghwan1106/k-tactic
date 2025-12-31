'use client';

import { useState } from 'react';
import teamsData from '@/data/teams.json';
import { Brain, Zap, TrendingUp, BarChart3 } from 'lucide-react';

export default function PredictionPage() {
  const [homeTeam, setHomeTeam] = useState('울산 HD FC');
  const [awayTeam, setAwayTeam] = useState('FC서울');
  const [showResult, setShowResult] = useState(false);

  const getTeamMetrics = (teamName: string) => {
    return teamsData.metrics.find(m => m.team === teamName);
  };

  const getTeamStanding = (teamName: string) => {
    return teamsData.standings.find(s => s.team === teamName);
  };

  const predictMatch = () => {
    const homeMetrics = getTeamMetrics(homeTeam);
    const awayMetrics = getTeamMetrics(awayTeam);
    const homeStanding = getTeamStanding(homeTeam);
    const awayStanding = getTeamStanding(awayTeam);

    if (!homeMetrics || !awayMetrics || !homeStanding || !awayStanding) {
      return { homeWin: 33, draw: 34, awayWin: 33, homeGoals: 1, awayGoals: 1 };
    }

    // Simple prediction based on metrics
    const homeScore = (homeStanding.points / 33) * 30 +
                     (homeMetrics.shot_conversion) +
                     (homeMetrics.pass_success_rate / 10) +
                     10; // Home advantage

    const awayScore = (awayStanding.points / 33) * 30 +
                     (awayMetrics.shot_conversion) +
                     (awayMetrics.pass_success_rate / 10);

    const total = homeScore + awayScore + 20; // 20 for draw possibility
    const homeWin = Math.round((homeScore / total) * 100);
    const awayWin = Math.round((awayScore / total) * 100);
    const draw = 100 - homeWin - awayWin;

    const homeGoals = Math.round(homeStanding.goals_for / 33 * 10) / 10;
    const awayGoals = Math.round(awayStanding.goals_for / 33 * 10) / 10;

    return { homeWin, draw, awayWin, homeGoals, awayGoals };
  };

  const prediction = predictMatch();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">AI 경기 예측</h1>
          <p className="text-gray-400">데이터 기반 경기 결과 예측 시뮬레이션</p>
        </div>
        <div className="flex items-center gap-2 bg-purple-500/20 text-purple-400 px-4 py-2 rounded-full text-sm">
          <Brain className="w-4 h-4" />
          AI 분석 모드
        </div>
      </div>

      {/* Match Setup */}
      <div className="stat-card rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">경기 설정</h2>
        <div className="flex items-center justify-center gap-8">
          {/* Home Team */}
          <div className="flex-1 text-center">
            <p className="text-gray-400 text-sm mb-3">홈팀</p>
            <select
              value={homeTeam}
              onChange={(e) => { setHomeTeam(e.target.value); setShowResult(false); }}
              className="w-full max-w-xs mx-auto px-4 py-3 bg-[#0d0d0d] border border-[#27272a] rounded-lg text-white text-center text-lg font-medium focus:outline-none focus:border-blue-500"
            >
              {teamsData.standings.map(team => (
                <option key={team.team} value={team.team} disabled={team.team === awayTeam}>
                  {team.team}
                </option>
              ))}
            </select>
            <div className="mt-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-2xl font-bold">
                {homeTeam.charAt(0)}
              </div>
            </div>
          </div>

          {/* VS */}
          <div className="text-4xl font-bold text-gray-600">VS</div>

          {/* Away Team */}
          <div className="flex-1 text-center">
            <p className="text-gray-400 text-sm mb-3">원정팀</p>
            <select
              value={awayTeam}
              onChange={(e) => { setAwayTeam(e.target.value); setShowResult(false); }}
              className="w-full max-w-xs mx-auto px-4 py-3 bg-[#0d0d0d] border border-[#27272a] rounded-lg text-white text-center text-lg font-medium focus:outline-none focus:border-blue-500"
            >
              {teamsData.standings.map(team => (
                <option key={team.team} value={team.team} disabled={team.team === homeTeam}>
                  {team.team}
                </option>
              ))}
            </select>
            <div className="mt-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-2xl font-bold">
                {awayTeam.charAt(0)}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => setShowResult(true)}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2 mx-auto"
          >
            <Zap className="w-5 h-5" />
            AI 예측 분석 시작
          </button>
        </div>
      </div>

      {/* Prediction Result */}
      {showResult && (
        <div className="stat-card rounded-xl p-6 animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">AI 예측 결과</h2>
              <p className="text-gray-400 text-sm">2024 시즌 데이터 기반 분석</p>
            </div>
          </div>

          {/* Win Probability */}
          <div className="mb-8">
            <p className="text-gray-400 text-sm mb-3">승리 확률</p>
            <div className="flex items-center gap-2">
              <span className="w-24 text-right text-blue-400 font-medium">{homeTeam.split(' ')[0]}</span>
              <div className="flex-1 h-10 bg-[#27272a] rounded-full overflow-hidden flex">
                <div
                  className="h-full bg-blue-500 flex items-center justify-center text-white font-bold transition-all duration-500"
                  style={{ width: `${prediction.homeWin}%` }}
                >
                  {prediction.homeWin}%
                </div>
                <div
                  className="h-full bg-gray-600 flex items-center justify-center text-white font-bold transition-all duration-500"
                  style={{ width: `${prediction.draw}%` }}
                >
                  {prediction.draw}%
                </div>
                <div
                  className="h-full bg-red-500 flex items-center justify-center text-white font-bold transition-all duration-500"
                  style={{ width: `${prediction.awayWin}%` }}
                >
                  {prediction.awayWin}%
                </div>
              </div>
              <span className="w-24 text-red-400 font-medium">{awayTeam.split(' ')[0]}</span>
            </div>
            <div className="flex justify-center mt-2 text-sm text-gray-500">
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-blue-500 rounded"></span> 홈승</span>
              <span className="mx-4 flex items-center gap-1"><span className="w-3 h-3 bg-gray-600 rounded"></span> 무승부</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-500 rounded"></span> 원정승</span>
            </div>
          </div>

          {/* Expected Score */}
          <div className="bg-[#0d0d0d] rounded-xl p-6 text-center">
            <p className="text-gray-400 text-sm mb-4">예상 스코어</p>
            <div className="flex items-center justify-center gap-8">
              <div>
                <p className="text-lg text-gray-400 mb-2">{homeTeam}</p>
                <p className="text-6xl font-bold text-white">{Math.round(prediction.homeGoals * 0.6 + 0.8)}</p>
              </div>
              <div className="text-4xl text-gray-600">:</div>
              <div>
                <p className="text-lg text-gray-400 mb-2">{awayTeam}</p>
                <p className="text-6xl font-bold text-white">{Math.round(prediction.awayGoals * 0.5 + 0.5)}</p>
              </div>
            </div>
          </div>

          {/* Key Factors */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#0d0d0d] rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-2">홈팀 강점</p>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• 홈 어드밴티지 (+10%)</li>
                <li>• 패스 성공률: {getTeamMetrics(homeTeam)?.pass_success_rate}%</li>
                <li>• 슈팅 결정력: {getTeamMetrics(homeTeam)?.shot_conversion}%</li>
              </ul>
            </div>
            <div className="bg-[#0d0d0d] rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-2">원정팀 강점</p>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• 리그 순위: {getTeamStanding(awayTeam)?.rank}위</li>
                <li>• 패스 성공률: {getTeamMetrics(awayTeam)?.pass_success_rate}%</li>
                <li>• 슈팅 결정력: {getTeamMetrics(awayTeam)?.shot_conversion}%</li>
              </ul>
            </div>
          </div>

          <p className="text-gray-500 text-xs text-center mt-6">
            * 본 예측은 2024 시즌 통계 데이터를 기반으로 한 AI 시뮬레이션이며, 실제 경기 결과와 다를 수 있습니다.
          </p>
        </div>
      )}

      {/* Model Info */}
      <div className="stat-card rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">AI 예측 모델 정보</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#0d0d0d] rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">분석 요소</p>
            <p className="text-white font-medium">팀 지표, 순위, 득실점</p>
          </div>
          <div className="bg-[#0d0d0d] rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">학습 데이터</p>
            <p className="text-white font-medium">579,306 이벤트</p>
          </div>
          <div className="bg-[#0d0d0d] rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">예측 정확도</p>
            <p className="text-white font-medium">개발 중 (데모)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
