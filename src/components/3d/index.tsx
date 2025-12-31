'use client';

import dynamic from 'next/dynamic';

// SSR 비활성화를 위한 동적 import
export const Field3D = dynamic(() => import('./Field3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        <p className="text-zinc-400 text-sm">3D 뷰 로딩 중...</p>
      </div>
    </div>
  ),
});

export const Formation3D = dynamic(() => import('./Formation3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        <p className="text-zinc-400 text-sm">3D 포메이션 로딩 중...</p>
      </div>
    </div>
  ),
});

export const BarChart3D = dynamic(() => import('./BarChart3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        <p className="text-zinc-400 text-sm">3D 차트 로딩 중...</p>
      </div>
    </div>
  ),
});

export const RadarChart3D = dynamic(() => import('./RadarChart3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        <p className="text-zinc-400 text-sm">3D 레이더 차트 로딩 중...</p>
      </div>
    </div>
  ),
});

export const Background3D = dynamic(() => import('./Background3D'), {
  ssr: false,
  loading: () => null,
});
