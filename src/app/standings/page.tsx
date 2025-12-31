'use client';

import teamsData from '@/data/teams.json';
import { Trophy, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function StandingsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-mono text-zinc-500 tracking-widest mb-2">STANDINGS — 2024 SEASON</p>
          <div className="h-0.5 w-16 bg-gradient-to-r from-emerald-500 to-green-500 mb-3"></div>
          <h1 className="text-4xl font-black text-white mb-2">K리그 2024 순위표</h1>
          <p className="text-zinc-400">정규시즌 33라운드 기준 최종 순위</p>
        </div>
        <div className="flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm border border-amber-500/30">
          <Trophy className="w-5 h-5" />
          <span className="font-bold">시즌 종료</span>
        </div>
      </div>

      {/* Full Standings Table */}
      <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-emerald-600">
                <th className="text-left py-4 px-6 text-white font-bold text-sm">순위</th>
                <th className="text-left py-4 px-6 text-white font-bold text-sm">팀</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">경기</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">승</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">무</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">패</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">득점</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">실점</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">득실</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">승점</th>
                <th className="text-center py-4 px-6 text-white font-bold text-sm">승률</th>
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
                    className={`border-b border-zinc-800 hover:bg-zinc-800/50 ${
                      isPlayoff ? 'bg-emerald-500/5' : isRelegation ? 'bg-red-500/5' : ''
                    }`}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <span className={`rank-badge ${team.rank <= 3 ? `rank-${team.rank}` : 'bg-zinc-700 text-zinc-300'}`}>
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
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white text-xs font-bold">
                          {team.team.charAt(0)}
                        </div>
                        <span className="font-medium text-white">{team.team}</span>
                      </div>
                    </td>
                    <td className="text-center py-4 px-6 text-zinc-400">{team.games}</td>
                    <td className="text-center py-4 px-6 text-emerald-400 font-bold">{team.wins}</td>
                    <td className="text-center py-4 px-6 text-zinc-400">{team.draws}</td>
                    <td className="text-center py-4 px-6 text-red-400">{team.losses}</td>
                    <td className="text-center py-4 px-6 text-white">{team.goals_for}</td>
                    <td className="text-center py-4 px-6 text-zinc-400">{team.goals_against}</td>
                    <td className="text-center py-4 px-6">
                      <span className={`font-bold ${
                        team.goal_diff > 0 ? 'text-emerald-400' :
                        team.goal_diff < 0 ? 'text-red-400' : 'text-zinc-400'
                      }`}>
                        {team.goal_diff > 0 ? '+' : ''}{team.goal_diff}
                      </span>
                    </td>
                    <td className="text-center py-4 px-6">
                      <span className="text-xl font-black text-white">{team.points}</span>
                    </td>
                    <td className="text-center py-4 px-6">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-2 bg-zinc-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              parseFloat(winRate) >= 50 ? 'bg-emerald-500' :
                              parseFloat(winRate) >= 40 ? 'bg-amber-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${winRate}%` }}
                          />
                        </div>
                        <span className="text-zinc-400 text-sm w-12">{winRate}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="bg-zinc-800 px-6 py-4 flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-emerald-500/30" />
            <span className="text-zinc-400">플레이오프 진출 (1-6위)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-red-500/30" />
            <span className="text-zinc-400">강등권 (11-12위)</span>
          </div>
        </div>
      </div>

      {/* Season Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900 rounded-xl p-6 border-l-4 border-emerald-500 hover-lift">
          <p className="text-xs font-mono text-zinc-500 tracking-widest mb-2">TOTAL GOALS</p>
          <p className="text-4xl font-black text-white">
            {teamsData.standings.reduce((sum, t) => sum + t.goals_for, 0)}
          </p>
          <p className="text-zinc-500 text-sm mt-1">경기당 평균 2.7골</p>
        </div>
        <div className="bg-zinc-900 rounded-xl p-6 border-l-4 border-amber-500 hover-lift">
          <p className="text-xs font-mono text-zinc-500 tracking-widest mb-2">TOP SCORER TEAM</p>
          <p className="text-2xl font-black text-emerald-400">강원FC</p>
          <p className="text-zinc-500 text-sm mt-1">58골</p>
        </div>
        <div className="bg-zinc-900 rounded-xl p-6 border-l-4 border-emerald-500 hover-lift">
          <p className="text-xs font-mono text-zinc-500 tracking-widest mb-2">BEST DEFENSE</p>
          <p className="text-2xl font-black text-emerald-400">울산 HD FC</p>
          <p className="text-zinc-500 text-sm mt-1">36실점</p>
        </div>
      </div>
    </div>
  );
}
