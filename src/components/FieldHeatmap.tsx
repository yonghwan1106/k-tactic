'use client';

interface FieldHeatmapProps {
  data: number[][];  // 7x10 grid (0-100 normalized values)
  teamName: string;
}

// 값에 따른 색상 반환 (0: 파랑 -> 100: 빨강)
function getHeatColor(value: number): string {
  if (value < 20) return 'rgba(59, 130, 246, 0.3)';   // 파랑
  if (value < 40) return 'rgba(34, 197, 94, 0.4)';    // 초록
  if (value < 60) return 'rgba(234, 179, 8, 0.5)';    // 노랑
  if (value < 80) return 'rgba(249, 115, 22, 0.6)';   // 주황
  return 'rgba(239, 68, 68, 0.7)';                     // 빨강
}

export default function FieldHeatmap({ data, teamName }: FieldHeatmapProps) {
  return (
    <div className="relative">
      <div className="relative aspect-[105/68] bg-gradient-to-b from-green-800 to-green-900 rounded-lg overflow-hidden">
        {/* Field markings */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 105 68" preserveAspectRatio="none">
          {/* Field outline */}
          <rect x="0" y="0" width="105" height="68" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />

          {/* Center line */}
          <line x1="52.5" y1="0" x2="52.5" y2="68" stroke="rgba(255,255,255,0.3)" strokeWidth="0.3" />

          {/* Center circle */}
          <circle cx="52.5" cy="34" r="9.15" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.3" />

          {/* Center spot */}
          <circle cx="52.5" cy="34" r="0.5" fill="rgba(255,255,255,0.5)" />

          {/* Left penalty area */}
          <rect x="0" y="13.84" width="16.5" height="40.32" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.3" />

          {/* Right penalty area */}
          <rect x="88.5" y="13.84" width="16.5" height="40.32" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.3" />

          {/* Left goal area */}
          <rect x="0" y="24.84" width="5.5" height="18.32" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.3" />

          {/* Right goal area */}
          <rect x="99.5" y="24.84" width="5.5" height="18.32" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.3" />

          {/* Penalty spots */}
          <circle cx="11" cy="34" r="0.3" fill="rgba(255,255,255,0.5)" />
          <circle cx="94" cy="34" r="0.3" fill="rgba(255,255,255,0.5)" />
        </svg>

        {/* Heatmap grid */}
        <div className="absolute inset-0 grid grid-cols-10 grid-rows-7">
          {data.map((row, rowIndex) =>
            row.map((value, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className="transition-all duration-300"
                style={{
                  backgroundColor: getHeatColor(value),
                  filter: `blur(${value > 50 ? 2 : 1}px)`,
                }}
                title={`액션 빈도: ${value}%`}
              />
            ))
          )}
        </div>

        {/* Overlay for smooth effect */}
        <div className="absolute inset-0 pointer-events-none"
             style={{
               background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.1) 100%)',
               mixBlendMode: 'multiply'
             }}
        />

        {/* Team name overlay */}
        <div className="absolute top-4 left-4 bg-black/60 rounded-lg px-3 py-2">
          <p className="text-white text-sm font-bold">{teamName}</p>
          <p className="text-gray-300 text-xs">액션 분포</p>
        </div>

        {/* Direction indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-white/60 text-xs">
          <span>수비</span>
          <div className="w-16 h-0.5 bg-gradient-to-r from-white/30 to-white/60 relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-l-4 border-l-white/60 border-y-2 border-y-transparent" />
          </div>
          <span>공격</span>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-black/60 rounded-lg p-3">
          <p className="text-white text-xs font-medium mb-2">액션 빈도</p>
          <div className="flex items-center gap-1">
            <div className="w-4 h-3 rounded-sm" style={{ backgroundColor: 'rgba(59, 130, 246, 0.5)' }} />
            <div className="w-4 h-3 rounded-sm" style={{ backgroundColor: 'rgba(34, 197, 94, 0.5)' }} />
            <div className="w-4 h-3 rounded-sm" style={{ backgroundColor: 'rgba(234, 179, 8, 0.6)' }} />
            <div className="w-4 h-3 rounded-sm" style={{ backgroundColor: 'rgba(249, 115, 22, 0.7)' }} />
            <div className="w-4 h-3 rounded-sm" style={{ backgroundColor: 'rgba(239, 68, 68, 0.8)' }} />
          </div>
          <div className="flex justify-between text-gray-400 text-[10px] mt-1">
            <span>낮음</span>
            <span>높음</span>
          </div>
        </div>
      </div>
    </div>
  );
}
