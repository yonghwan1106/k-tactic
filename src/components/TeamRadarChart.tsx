'use client';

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

interface TeamMetrics {
  team: string;
  pass_success_rate: number;
  forward_pass_rate: number;
  shot_conversion: number;
  duel_success_rate: number;
  tackle_success_rate: number;
  attack_zone_pct: number;
}

interface TeamRadarChartProps {
  teams: TeamMetrics[];
  selectedTeams: string[];
}

const COLORS = ['#3b82f6', '#ef4444', '#22c55e', '#f59e0b', '#8b5cf6', '#06b6d4'];

export default function TeamRadarChart({ teams, selectedTeams }: TeamRadarChartProps) {
  const categories = [
    { key: 'pass_success_rate', label: '패스 성공률', scale: 1 },
    { key: 'forward_pass_rate', label: '전진 패스', scale: 1.5 },
    { key: 'shot_conversion', label: '결정력', scale: 5 },
    { key: 'tackle_success_rate', label: '태클 성공률', scale: 2 },
    { key: 'attack_zone_pct', label: '공격 성향', scale: 3 },
  ];

  const selectedTeamsData = teams.filter(t => selectedTeams.includes(t.team));

  const data = categories.map(cat => {
    const dataPoint: { [key: string]: string | number } = { subject: cat.label };
    selectedTeamsData.forEach(team => {
      const rawValue = team[cat.key as keyof TeamMetrics] as number;
      dataPoint[team.team] = Math.min(rawValue * cat.scale, 100);
    });
    return dataPoint;
  });

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#27272a" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: '#a1a1aa', fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fill: '#71717a', fontSize: 10 }}
            tickCount={5}
          />
          {selectedTeamsData.map((team, index) => (
            <Radar
              key={team.team}
              name={team.team}
              dataKey={team.team}
              stroke={COLORS[index % COLORS.length]}
              fill={COLORS[index % COLORS.length]}
              fillOpacity={0.2}
              strokeWidth={2}
            />
          ))}
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            formatter={(value) => <span style={{ color: '#ededed' }}>{value}</span>}
          />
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
  );
}
