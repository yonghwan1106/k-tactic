'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html, Line } from '@react-three/drei';
import { useRef, useState, useMemo, ReactElement } from 'react';
import * as THREE from 'three';

// 포메이션 정의 (4-3-3 기본)
const FORMATIONS: Record<string, [number, number][]> = {
  '4-3-3': [
    [0, -4],     // GK
    [-2, -2.5], [-0.7, -2.5], [0.7, -2.5], [2, -2.5],  // DF
    [-1.5, 0], [0, 0.5], [1.5, 0],  // MF
    [-2, 3], [0, 3.5], [2, 3],  // FW
  ],
  '4-4-2': [
    [0, -4],     // GK
    [-2, -2.5], [-0.7, -2.5], [0.7, -2.5], [2, -2.5],  // DF
    [-2.5, 0], [-0.8, 0], [0.8, 0], [2.5, 0],  // MF
    [-1, 3], [1, 3],  // FW
  ],
  '3-5-2': [
    [0, -4],     // GK
    [-1.5, -2.5], [0, -2.5], [1.5, -2.5],  // DF
    [-2.5, 0], [-1, 0.5], [0, 1], [1, 0.5], [2.5, 0],  // MF
    [-1, 3], [1, 3],  // FW
  ],
};

interface Formation3DProps {
  homeTeam: string;
  awayTeam: string;
  homeFormation?: string;
  awayFormation?: string;
  homeColor?: string;
  awayColor?: string;
}

// 선수 구체 컴포넌트
function PlayerSphere({
  position,
  color,
  label,
  isHome,
  index,
}: {
  position: [number, number, number];
  color: string;
  label: string;
  isHome: boolean;
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      // 부드러운 부유 애니메이션
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 2 + index * 0.5) * 0.05;

      // 호버 시 크기 변화
      const targetScale = hovered ? 1.3 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.5 : 0.2}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>
      {/* 선수 번호/위치 */}
      <Text
        position={[0, 0.5, 0]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {index === 0 ? 'GK' : index <= 4 ? 'DF' : index <= 7 ? 'MF' : 'FW'}
      </Text>
      {/* 호버 시 상세 정보 */}
      {hovered && (
        <Html position={[0, 0.8, 0]} center>
          <div className="bg-zinc-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap border border-zinc-700 shadow-xl">
            <div className="font-bold">{label}</div>
            <div className="text-zinc-400 text-xs">
              {index === 0 ? '골키퍼' : index <= 4 ? '수비수' : index <= 7 ? '미드필더' : '공격수'}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

// 패스 라인 시각화
function PassLines({ positions, color }: { positions: [number, number][]; color: string }) {
  const lines = useMemo(() => {
    const result: ReactElement[] = [];
    // 미드필더와 공격수 연결
    const midfielders = positions.slice(5, 8);
    const forwards = positions.slice(8);

    midfielders.forEach((mf, i) => {
      forwards.forEach((fw, j) => {
        result.push(
          <Line
            key={`pass-${i}-${j}`}
            points={[
              [mf[0], 0.1, mf[1]],
              [fw[0], 0.1, fw[1]],
            ]}
            color={color}
            lineWidth={1}
            transparent
            opacity={0.3}
            dashed
            dashSize={0.2}
            gapSize={0.1}
          />
        );
      });
    });

    return result;
  }, [positions, color]);

  return <>{lines}</>;
}

// 축구장 바닥 (절반)
function HalfField({ isHome }: { isHome: boolean }) {
  const xOffset = isHome ? -4 : 4;

  return (
    <group position={[xOffset, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[7, 9]} />
        <meshStandardMaterial color={isHome ? '#1a3d2a' : '#2a1a3d'} />
      </mesh>
      {/* 중앙선 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[isHome ? 3.5 : -3.5, 0.01, 0]}>
        <planeGeometry args={[0.05, 9]} />
        <meshBasicMaterial color="white" />
      </mesh>
      {/* 페널티 박스 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[isHome ? -2 : 2, 0.01, 0]}>
        <planeGeometry args={[3, 5]} />
        <meshBasicMaterial color="white" transparent opacity={0.1} />
      </mesh>
    </group>
  );
}

// 팀 포메이션 그룹
function TeamFormation({
  team,
  formation,
  color,
  isHome,
}: {
  team: string;
  formation: string;
  color: string;
  isHome: boolean;
}) {
  const positions = FORMATIONS[formation] || FORMATIONS['4-3-3'];
  const xOffset = isHome ? -4 : 4;
  const xMultiplier = isHome ? 1 : -1;

  return (
    <group>
      {/* 팀 이름 */}
      <Text
        position={[xOffset, 0.5, -5]}
        fontSize={0.4}
        color={color}
        anchorX="center"
      >
        {team}
      </Text>
      <Text
        position={[xOffset, 0.2, -5]}
        fontSize={0.25}
        color="#a1a1aa"
        anchorX="center"
      >
        {formation}
      </Text>

      {/* 선수 구체 */}
      {positions.map((pos, i) => (
        <PlayerSphere
          key={`${team}-${i}`}
          position={[xOffset + pos[0] * xMultiplier, 0.3, pos[1]]}
          color={color}
          label={team}
          isHome={isHome}
          index={i}
        />
      ))}

      {/* 패스 라인 */}
      <group position={[xOffset, 0, 0]}>
        <PassLines
          positions={positions.map((p) => [p[0] * xMultiplier, p[1]])}
          color={color}
        />
      </group>
    </group>
  );
}

// 메인 씬
function Scene({
  homeTeam,
  awayTeam,
  homeFormation = '4-3-3',
  awayFormation = '4-3-3',
  homeColor = '#10b981',
  awayColor = '#ef4444',
}: Formation3DProps) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 15, 5]} intensity={1} castShadow />
      <pointLight position={[-10, 10, -5]} intensity={0.3} color="#10b981" />
      <pointLight position={[10, 10, -5]} intensity={0.3} color="#ef4444" />

      {/* 축구장 */}
      <HalfField isHome={true} />
      <HalfField isHome={false} />

      {/* 팀 포메이션 */}
      <TeamFormation
        team={homeTeam}
        formation={homeFormation}
        color={homeColor}
        isHome={true}
      />
      <TeamFormation
        team={awayTeam}
        formation={awayFormation}
        color={awayColor}
        isHome={false}
      />

      {/* VS 텍스트 */}
      <Text
        position={[0, 1, 0]}
        fontSize={0.6}
        color="#ffffff"
        anchorX="center"
        fontWeight="bold"
      >
        VS
      </Text>

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2.2}
        minDistance={8}
        maxDistance={25}
      />
    </>
  );
}

// 래퍼 컴포넌트
export default function Formation3D(props: Formation3DProps) {
  return (
    <div className="w-full h-[500px] bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 relative">
      <Canvas
        camera={{ position: [0, 12, 15], fov: 45 }}
        shadows
        gl={{ antialias: true }}
      >
        <Scene {...props} />
      </Canvas>
      <div className="absolute bottom-4 left-4 flex items-center gap-4 text-xs text-zinc-400">
        <span>마우스 드래그: 회전</span>
        <span>스크롤: 줌</span>
      </div>
      <div className="absolute top-4 right-4 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span className="text-xs text-zinc-400">홈팀</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-xs text-zinc-400">원정팀</span>
        </div>
      </div>
    </div>
  );
}
