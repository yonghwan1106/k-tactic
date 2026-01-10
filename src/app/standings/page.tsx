'use client';

import { useEffect, useState } from 'react';
import teamsData from '@/data/teams.json';
import { Trophy, TrendingUp, TrendingDown, ListOrdered, Sparkles } from 'lucide-react';

export default function StandingsPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 동적 계산: TOP SCORER TEAM (최다 득점팀)
  const topScorerTeam = [...teamsData.standings].sort((a, b) => b.goals_for - a.goals_for)[0];

  // 동적 계산: BEST DEFENSE (최소 실점팀)
  const bestDefenseTeam = [...teamsData.standings].sort((a, b) => a.goals_against - b.goals_against)[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className={`flex items-start justify-between ${mounted ? 'animate-fade-in-down' : 'opacity-0'}`}>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-emerald-500 to-transparent" />
            <span className="text-xs font-mono text-emerald-400 tracking-[0.2em]">STANDINGS — 2024 SEASON</span>
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-display font-black tracking-tight">
              <span className="gradient-text">K리그 2024</span>
              <span className="text-white ml-3">순위표</span>
            </h1>
            <p className="text-zinc-400">
              정규시즌 33라운드 기준 최종 순위
              <span className="inline-flex items-center gap-1 ml-2 text-emerald-400">
                <Sparkles className="w-4 h-4" />
                시즌 종료
              </span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-xl text-sm border border-amber-500/30">
            <Trophy className="w-5 h-5" />
            <span className="font-display font-bold">FINAL</span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center border border-emerald-500/30">
            <ListOrdered className="w-7 h-7 text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Full Standings Table */}
      <div
        className={`glass-card-strong rounded-2xl overflow-hidden border border-zinc-800/50 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '100ms' }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-emerald-600 to-cyan-600">
                <th className="text-left py-4 px-6 text-white font-mono text-xs tracking-wider">RANK</th>
                <th className="text-left py-4 px-6 text-white font-mono text-xs tracking-wider">TEAM</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">GP</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">W</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">D</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">L</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">GF</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">GA</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">GD</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">PTS</th>
                <th className="text-center py-4 px-6 text-white font-mono text-xs tracking-wider">WIN%</th>
              </tr>
            </thead>
            <tbody>
              {teamsData.standings.map((team, index) => {
                const winRate = ((team.wins / team.games) * 100).toFixed(1);
                const isPlayoff = team.rank <= 6;
                const isRelegation = team.rank >= 11;

                return (
                  <tr
                    key={team.team}
                    className={`border-b border-zinc-800/50 hover:bg-zinc-900/50 transition-colors ${
                      isPlayoff ? 'bg-emerald-500/5' : isRelegation ? 'bg-red-500/5' : ''
                    }`}
                    style={{ animationDelay: `${150 + index * 30}ms` }}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm ${
                          team.rank === 1 ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-lg shadow-amber-500/30' :
                          team.rank === 2 ? 'bg-gradient-to-br from-zinc-300 to-zinc-500 text-white' :
                          team.rank === 3 ? 'bg-gradient-to-br from-amber-700 to-amber-900 text-white' :
                          'bg-zinc-800 text-zinc-300'
                        }`}>
                          {team.rank}
                        </span>
                        {team.rank <= 3 && (
                          <TrendingUp className="w-4 h-4 text-emerald-400" />
                        )}
                        {team.rank >= 11 && (
                          <TrendingDown className="w-4 h-4 text-red-400" />
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center text-white text-sm font-display font-bold shadow-lg shadow-emerald-500/20">
                          {team.team.charAt(0)}
                        </div>
                        <span className="font-display font-bold text-white">{team.team}</span>
                      </div>
                    </td>
                    <td className="text-center py-4 px-6 text-zinc-400 font-mono">{team.games}</td>
                    <td className="text-center py-4 px-6 text-emerald-400 font-mono font-bold">{team.wins}</td>
                    <td className="text-center py-4 px-6 text-zinc-400 font-mono">{team.draws}</td>
                    <td className="text-center py-4 px-6 text-red-400 font-mono">{team.losses}</td>
                    <td className="text-center py-4 px-6 text-white font-mono">{team.goals_for}</td>
                    <td className="text-center py-4 px-6 text-zinc-400 font-mono">{team.goals_against}</td>
                    <td className="text-center py-4 px-6">
                      <span className={`font-mono font-bold ${
                        team.goal_diff > 0 ? 'text-emerald-400' :
                        team.goal_diff < 0 ? 'text-red-400' : 'text-zinc-400'
                      }`}>
                        {team.goal_diff > 0 ? '+' : ''}{team.goal_diff}
                      </span>
                    </td>
                    <td className="text-center py-4 px-6">
                      <span className="text-xl font-display font-black text-white">{team.points}</span>
                    </td>
                    <td className="text-center py-4 px-6">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-2 bg-zinc-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              parseFloat(winRate) >= 50 ? 'bg-gradient-to-r from-emerald-500 to-cyan-500' :
                              parseFloat(winRate) >= 40 ? 'bg-gradient-to-r from-amber-500 to-orange-500' : 'bg-gradient-to-r from-red-500 to-pink-500'
                            }`}
                            style={{ width: `${winRate}%` }}
                          />
                        </div>
                        <span className="text-zinc-400 text-sm font-mono w-12">{winRate}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="bg-zinc-900/70 px-6 py-4 flex items-center gap-6 text-sm border-t border-zinc-800/50">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-emerald-500/30" />
            <span className="text-zinc-400 font-mono text-xs">PLAYOFF (1-6)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-red-500/30" />
            <span className="text-zinc-400 font-mono text-xs">RELEGATION (11-12)</span>
          </div>
        </div>
      </div>

      {/* Season Stats Summary */}
      <div
        className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '200ms' }}
      >
        <div className="glass-card-strong rounded-2xl p-6 border-l-4 border-emerald-500 hover-lift">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1 h-4 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full" />
            <span className="text-[10px] font-mono text-emerald-400 tracking-[0.15em]">TOTAL GOALS</span>
          </div>
          <p className="text-4xl font-display font-black text-white">
            {teamsData.standings.reduce((sum, t) => sum + t.goals_for, 0)}
          </p>
          <p className="text-zinc-500 text-sm font-mono mt-1">경기당 평균 2.7골</p>
        </div>
        <div className="glass-card-strong rounded-2xl p-6 border-l-4 border-amber-500 hover-lift">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1 h-4 bg-gradient-to-b from-amber-400 to-orange-400 rounded-full" />
            <span className="text-[10px] font-mono text-amber-400 tracking-[0.15em]">TOP SCORER TEAM</span>
          </div>
          <p className="text-2xl font-display font-black text-emerald-400">{topScorerTeam.team}</p>
          <p className="text-zinc-500 text-sm font-mono mt-1">{topScorerTeam.goals_for}골</p>
        </div>
        <div className="glass-card-strong rounded-2xl p-6 border-l-4 border-blue-500 hover-lift">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1 h-4 bg-gradient-to-b from-blue-400 to-cyan-400 rounded-full" />
            <span className="text-[10px] font-mono text-blue-400 tracking-[0.15em]">BEST DEFENSE</span>
          </div>
          <p className="text-2xl font-display font-black text-emerald-400">{bestDefenseTeam.team}</p>
          <p className="text-zinc-500 text-sm font-mono mt-1">{bestDefenseTeam.goals_against}실점</p>
        </div>
      </div>
    </div>
  );
}
