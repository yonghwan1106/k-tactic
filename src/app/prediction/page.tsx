'use client';

import { useState, useEffect } from 'react';
import teamsData from '@/data/teams.json';
import { Brain, Zap, TrendingUp, BarChart3, Sparkles, ChevronDown } from 'lucide-react';

export default function PredictionPage() {
  const [homeTeam, setHomeTeam] = useState('울산 HD FC');
  const [awayTeam, setAwayTeam] = useState('FC서울');
  const [showResult, setShowResult] = useState(false);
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

  const predictMatch = () => {
    const homeMetrics = getTeamMetrics(homeTeam);
    const awayMetrics = getTeamMetrics(awayTeam);
    const homeStanding = getTeamStanding(homeTeam);
    const awayStanding = getTeamStanding(awayTeam);

    if (!homeMetrics || !awayMetrics || !homeStanding || !awayStanding) {
      return { homeWin: 33, draw: 34, awayWin: 33, homeGoals: 1, awayGoals: 1 };
    }

    const homeScore = (homeStanding.points / 33) * 30 +
                     (homeMetrics.shot_conversion) +
                     (homeMetrics.pass_success_rate / 10) +
                     10;

    const awayScore = (awayStanding.points / 33) * 30 +
                     (awayMetrics.shot_conversion) +
                     (awayMetrics.pass_success_rate / 10);

    const total = homeScore + awayScore + 20;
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
      <div className={`flex items-start justify-between ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-purple-500 to-transparent" />
            <span className="text-xs font-mono text-purple-400 tracking-[0.2em]">AI PREDICTION — ENGINE</span>
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-display font-black tracking-tight">
              <span className="gradient-text">AI 경기</span>
              <span className="text-white ml-3">예측</span>
            </h1>
            <p className="text-zinc-400">
              데이터 기반 경기 결과 예측 시뮬레이션
              <span className="inline-flex items-center gap-1 ml-2 text-purple-400">
                <Sparkles className="w-4 h-4" />
                AI 분석 모드
              </span>
            </p>
          </div>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30">
          <Brain className="w-7 h-7 text-purple-400" />
        </div>
      </div>

      {/* Match Setup */}
      <div
        className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '100ms' }}
      >
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1 h-4 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full" />
          <span className="text-[10px] font-mono text-purple-400 tracking-[0.15em]">MATCH SETUP</span>
        </div>
        <h2 className="text-xl font-display font-bold text-white mb-6">경기 설정</h2>

        <div className="flex items-center justify-center gap-8">
          {/* Home Team */}
          <div className="flex-1 text-center">
            <p className="text-zinc-500 text-xs font-mono mb-3">HOME</p>
            <div className="relative max-w-xs mx-auto">
              <select
                value={homeTeam}
                onChange={(e) => { setHomeTeam(e.target.value); setShowResult(false); }}
                className="w-full px-4 py-3 bg-zinc-900/80 border border-blue-500/50 rounded-xl text-white text-center text-lg font-medium focus:outline-none focus:border-blue-400 appearance-none cursor-pointer"
              >
                {teamsData.standings.map(team => (
                  <option key={team.team} value={team.team} disabled={team.team === awayTeam}>
                    {team.team}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
            </div>
            <div className="mt-4">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-2xl font-display font-black shadow-lg shadow-blue-500/25 border border-blue-400/30">
                {homeTeam.charAt(0)}
              </div>
            </div>
          </div>

          {/* VS */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30">
              <span className="text-2xl font-display font-black text-zinc-600">VS</span>
            </div>
          </div>

          {/* Away Team */}
          <div className="flex-1 text-center">
            <p className="text-zinc-500 text-xs font-mono mb-3">AWAY</p>
            <div className="relative max-w-xs mx-auto">
              <select
                value={awayTeam}
                onChange={(e) => { setAwayTeam(e.target.value); setShowResult(false); }}
                className="w-full px-4 py-3 bg-zinc-900/80 border border-red-500/50 rounded-xl text-white text-center text-lg font-medium focus:outline-none focus:border-red-400 appearance-none cursor-pointer"
              >
                {teamsData.standings.map(team => (
                  <option key={team.team} value={team.team} disabled={team.team === homeTeam}>
                    {team.team}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
            </div>
            <div className="mt-4">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-2xl font-display font-black shadow-lg shadow-red-500/25 border border-red-400/30">
                {awayTeam.charAt(0)}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => setShowResult(true)}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-display font-bold rounded-xl hover:opacity-90 transition-all flex items-center gap-2 mx-auto shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40"
          >
            <Zap className="w-5 h-5" />
            AI 예측 분석 시작
          </button>
        </div>
      </div>

      {/* Prediction Result */}
      {showResult && (
        <div
          className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '150ms' }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center border border-emerald-500/30">
              <BarChart3 className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-4 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full" />
                <span className="text-[10px] font-mono text-emerald-400 tracking-[0.15em]">AI PREDICTION RESULT</span>
              </div>
              <h2 className="text-xl font-display font-bold text-white">AI 예측 결과</h2>
              <p className="text-zinc-500 text-sm">2024 시즌 데이터 기반 분석</p>
            </div>
          </div>

          {/* Win Probability */}
          <div className="mb-8">
            <p className="text-zinc-500 text-xs font-mono mb-3">WIN PROBABILITY</p>
            <div className="flex items-center gap-3">
              <span className="w-24 text-right text-blue-400 font-mono font-bold">{homeTeam.split(' ')[0]}</span>
              <div className="flex-1 h-12 bg-zinc-900 rounded-xl overflow-hidden flex border border-zinc-800">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-blue-400 flex items-center justify-center text-white font-display font-bold transition-all duration-500"
                  style={{ width: `${prediction.homeWin}%` }}
                >
                  {prediction.homeWin}%
                </div>
                <div
                  className="h-full bg-zinc-700 flex items-center justify-center text-white font-display font-bold transition-all duration-500"
                  style={{ width: `${prediction.draw}%` }}
                >
                  {prediction.draw}%
                </div>
                <div
                  className="h-full bg-gradient-to-l from-red-600 to-red-400 flex items-center justify-center text-white font-display font-bold transition-all duration-500"
                  style={{ width: `${prediction.awayWin}%` }}
                >
                  {prediction.awayWin}%
                </div>
              </div>
              <span className="w-24 text-red-400 font-mono font-bold">{awayTeam.split(' ')[0]}</span>
            </div>
            <div className="flex justify-center mt-3 gap-6 text-sm">
              <span className="flex items-center gap-2"><span className="w-3 h-3 bg-blue-500 rounded"></span> <span className="text-zinc-500 font-mono">HOME</span></span>
              <span className="flex items-center gap-2"><span className="w-3 h-3 bg-zinc-600 rounded"></span> <span className="text-zinc-500 font-mono">DRAW</span></span>
              <span className="flex items-center gap-2"><span className="w-3 h-3 bg-red-500 rounded"></span> <span className="text-zinc-500 font-mono">AWAY</span></span>
            </div>
          </div>

          {/* Expected Score */}
          <div className="bg-zinc-900/70 rounded-xl p-8 text-center border border-zinc-800/50">
            <p className="text-zinc-500 text-xs font-mono mb-4">EXPECTED SCORE</p>
            <div className="flex items-center justify-center gap-8">
              <div>
                <p className="text-sm text-zinc-400 mb-2">{homeTeam}</p>
                <p className="text-6xl font-display font-black text-white">{Math.round(prediction.homeGoals * 0.6 + 0.8)}</p>
              </div>
              <div className="text-4xl font-display font-black text-zinc-700">:</div>
              <div>
                <p className="text-sm text-zinc-400 mb-2">{awayTeam}</p>
                <p className="text-6xl font-display font-black text-white">{Math.round(prediction.awayGoals * 0.5 + 0.5)}</p>
              </div>
            </div>
          </div>

          {/* Key Factors */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-zinc-900/70 rounded-xl p-5 border border-zinc-800/50">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-4 bg-blue-400 rounded-full" />
                <span className="text-[10px] font-mono text-blue-400 tracking-[0.15em]">HOME ADVANTAGE</span>
              </div>
              <ul className="text-sm text-zinc-300 space-y-2">
                <li className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  홈 어드밴티지 (+10%)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-zinc-500">패스 성공률:</span>
                  <span className="text-white font-mono">{getTeamMetrics(homeTeam)?.pass_success_rate}%</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-zinc-500">슈팅 결정력:</span>
                  <span className="text-white font-mono">{getTeamMetrics(homeTeam)?.shot_conversion}%</span>
                </li>
              </ul>
            </div>
            <div className="bg-zinc-900/70 rounded-xl p-5 border border-zinc-800/50">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-4 bg-red-400 rounded-full" />
                <span className="text-[10px] font-mono text-red-400 tracking-[0.15em]">AWAY ADVANTAGE</span>
              </div>
              <ul className="text-sm text-zinc-300 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-zinc-500">리그 순위:</span>
                  <span className="text-white font-mono">{getTeamStanding(awayTeam)?.rank}위</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-zinc-500">패스 성공률:</span>
                  <span className="text-white font-mono">{getTeamMetrics(awayTeam)?.pass_success_rate}%</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-zinc-500">슈팅 결정력:</span>
                  <span className="text-white font-mono">{getTeamMetrics(awayTeam)?.shot_conversion}%</span>
                </li>
              </ul>
            </div>
          </div>

          <p className="text-zinc-600 text-xs text-center mt-6 font-mono">
            * 본 예측은 2024 시즌 통계 데이터를 기반으로 한 AI 시뮬레이션이며, 실제 경기 결과와 다를 수 있습니다.
          </p>
        </div>
      )}

      {/* Model Info */}
      <div
        className={`glass-card-strong rounded-2xl p-6 border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '200ms' }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-4 bg-gradient-to-b from-orange-400 to-yellow-400 rounded-full" />
          <span className="text-[10px] font-mono text-orange-400 tracking-[0.15em]">MODEL INFO</span>
        </div>
        <h2 className="text-lg font-display font-bold text-white mb-4">AI 예측 모델 정보</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-zinc-900/70 rounded-xl p-4 border border-zinc-800/50">
            <p className="text-zinc-500 text-xs font-mono mb-1">ANALYSIS FACTORS</p>
            <p className="text-white font-display font-bold">팀 지표, 순위, 득실점</p>
          </div>
          <div className="bg-zinc-900/70 rounded-xl p-4 border border-zinc-800/50">
            <p className="text-zinc-500 text-xs font-mono mb-1">TRAINING DATA</p>
            <p className="text-white font-display font-bold">579,306 이벤트</p>
          </div>
          <div className="bg-zinc-900/70 rounded-xl p-4 border border-zinc-800/50">
            <p className="text-zinc-500 text-xs font-mono mb-1">ACCURACY</p>
            <p className="text-white font-display font-bold">개발 중 (데모)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
