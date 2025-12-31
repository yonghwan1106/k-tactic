'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html } from '@react-three/drei';
import { useRef, useMemo, useState, ReactElement } from 'react';
import * as THREE from 'three';

interface Field3DProps {
  data: number[][];
  teamName: string;
}

// 히트맵 값에 따른 색상 반환
function getHeatmapColor(value: number): THREE.Color {
  if (value < 20) return new THREE.Color(0x3b82f6); // 파랑
  if (value < 40) return new THREE.Color(0x22c55e); // 초록
  if (value < 60) return new THREE.Color(0xeab308); // 노랑
  if (value < 80) return new THREE.Color(0xf97316); // 주황
  return new THREE.Color(0xef4444); // 빨강
}

// 히트맵 막대 컴포넌트
function HeatmapBar({
  position,
  value,
  rowIndex,
  colIndex
}: {
  position: [number, number, number];
  value: number;
  rowIndex: number;
  colIndex: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const height = (value / 100) * 2 + 0.1; // 최소 높이 0.1
  const color = getHeatmapColor(value);

  useFrame((state) => {
    if (meshRef.current) {
      // 부드러운 애니메이션
      const targetY = height / 2;
      meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.1;

      // 호버 시 살짝 위로
      if (hovered) {
        meshRef.current.scale.y = 1.1;
      } else {
        meshRef.current.scale.y += (1 - meshRef.current.scale.y) * 0.1;
      }
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[0.8, height, 0.8]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={hovered ? 0.9 : 0.7}
          emissive={color}
          emissiveIntensity={hovered ? 0.3 : 0.1}
        />
      </mesh>
      {hovered && (
        <Html position={[0, height + 0.5, 0]} center>
          <div className="bg-zinc-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap border border-zinc-700">
            구역 [{rowIndex + 1}, {colIndex + 1}]: {value.toFixed(0)}%
          </div>
        </Html>
      )}
    </group>
  );
}

// 축구장 바닥
function FieldGround() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <planeGeometry args={[12, 8]} />
      <meshStandardMaterial color="#1a472a" />
    </mesh>
  );
}

// 축구장 라인
function FieldLines() {
  const lineColor = 'white';
  const lineWidth = 0.05;

  return (
    <group position={[0, 0.01, 0]}>
      {/* 외곽선 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.9, 6, 4]} />
        <meshBasicMaterial color={lineColor} side={THREE.DoubleSide} />
      </mesh>

      {/* 중앙선 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[lineWidth, 7.8]} />
        <meshBasicMaterial color={lineColor} />
      </mesh>

      {/* 중앙 원 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <ringGeometry args={[0.9, 1, 32]} />
        <meshBasicMaterial color={lineColor} side={THREE.DoubleSide} />
      </mesh>

      {/* 왼쪽 페널티 박스 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-4.5, 0, 0]}>
        <planeGeometry args={[2.5, 4.5]} />
        <meshBasicMaterial color={lineColor} transparent opacity={0.1} />
      </mesh>

      {/* 오른쪽 페널티 박스 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4.5, 0, 0]}>
        <planeGeometry args={[2.5, 4.5]} />
        <meshBasicMaterial color={lineColor} transparent opacity={0.1} />
      </mesh>

      {/* 왼쪽 골대 */}
      <mesh position={[-5.9, 0.5, 0]}>
        <boxGeometry args={[0.1, 1, 2]} />
        <meshStandardMaterial color="#ffffff" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* 오른쪽 골대 */}
      <mesh position={[5.9, 0.5, 0]}>
        <boxGeometry args={[0.1, 1, 2]} />
        <meshStandardMaterial color="#ffffff" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

// 히트맵 그리드
function HeatmapGrid({ data }: { data: number[][] }) {
  const bars = useMemo(() => {
    const result: ReactElement[] = [];
    const rows = data.length; // 7
    const cols = data[0]?.length || 10;

    const startX = -5;
    const startZ = -3.5;
    const stepX = 10 / cols;
    const stepZ = 7 / rows;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = startX + col * stepX + stepX / 2;
        const z = startZ + row * stepZ + stepZ / 2;
        const value = data[row]?.[col] || 0;

        result.push(
          <HeatmapBar
            key={`${row}-${col}`}
            position={[x, 0, z]}
            value={value}
            rowIndex={row}
            colIndex={col}
          />
        );
      }
    }
    return result;
  }, [data]);

  return <group>{bars}</group>;
}

// 방향 표시
function DirectionLabels() {
  return (
    <>
      <Text
        position={[-5.5, 0.5, -4.2]}
        fontSize={0.3}
        color="#10b981"
        anchorX="center"
      >
        수비
      </Text>
      <Text
        position={[5.5, 0.5, -4.2]}
        fontSize={0.3}
        color="#ef4444"
        anchorX="center"
      >
        공격
      </Text>
    </>
  );
}

// 메인 씬
function Scene({ data, teamName }: Field3DProps) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <pointLight position={[-10, 10, -5]} intensity={0.5} />

      <FieldGround />
      <FieldLines />
      <HeatmapGrid data={data} />
      <DirectionLabels />

      <Text
        position={[0, 3, -4.5]}
        fontSize={0.4}
        color="#ffffff"
        anchorX="center"
        font="/fonts/pretendard.woff"
      >
        {teamName} 액션 히트맵 (3D)
      </Text>

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2}
        minDistance={5}
        maxDistance={20}
      />
    </>
  );
}

// 래퍼 컴포넌트 (SSR 방지)
export default function Field3D({ data, teamName }: Field3DProps) {
  return (
    <div className="w-full h-[500px] bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800">
      <Canvas
        camera={{ position: [0, 8, 10], fov: 50 }}
        shadows
        gl={{ antialias: true }}
      >
        <Scene data={data} teamName={teamName} />
      </Canvas>
      <div className="absolute bottom-4 left-4 flex items-center gap-4 text-xs text-zinc-400">
        <span>마우스 드래그: 회전</span>
        <span>스크롤: 줌</span>
        <span>Shift+드래그: 이동</span>
      </div>
    </div>
  );
}
