'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html, RoundedBox } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

interface BarData {
  name: string;
  value: number;
  color?: string;
}

interface BarChart3DProps {
  data: BarData[];
  title?: string;
  maxValue?: number;
  showLabels?: boolean;
}

const COLORS = ['#10b981', '#059669', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#84cc16'];

// 개별 막대 컴포넌트
function Bar3D({
  data,
  index,
  maxValue,
  totalBars,
}: {
  data: BarData;
  index: number;
  maxValue: number;
  totalBars: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [animatedHeight, setAnimatedHeight] = useState(0);

  const targetHeight = (data.value / maxValue) * 4;
  const barWidth = 0.6;
  const gap = 0.3;
  const totalWidth = totalBars * (barWidth + gap) - gap;
  const xPos = index * (barWidth + gap) - totalWidth / 2 + barWidth / 2;
  const color = data.color || COLORS[index % COLORS.length];

  // 애니메이션 효과
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedHeight(targetHeight);
    }, index * 100);
    return () => clearTimeout(timer);
  }, [targetHeight, index]);

  useFrame(() => {
    if (meshRef.current) {
      // 부드러운 높이 애니메이션
      const currentHeight = meshRef.current.scale.y;
      const newHeight = currentHeight + (animatedHeight - currentHeight) * 0.1;
      meshRef.current.scale.y = Math.max(0.01, newHeight);
      meshRef.current.position.y = newHeight / 2;

      // 호버 효과
      if (hovered) {
        meshRef.current.scale.x = 1.1;
        meshRef.current.scale.z = 1.1;
      } else {
        meshRef.current.scale.x += (1 - meshRef.current.scale.x) * 0.1;
        meshRef.current.scale.z += (1 - meshRef.current.scale.z) * 0.1;
      }
    }
  });

  return (
    <group position={[xPos, 0, 0]}>
      {/* 막대 */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <RoundedBox args={[barWidth, 1, barWidth]} radius={0.05} smoothness={4}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 0.4 : 0.15}
            metalness={0.2}
            roughness={0.5}
          />
        </RoundedBox>
      </mesh>

      {/* 바닥 그림자/베이스 */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[barWidth / 2 + 0.1, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.2} />
      </mesh>

      {/* 라벨 */}
      <Text
        position={[0, -0.3, 0.5]}
        fontSize={0.18}
        color="#a1a1aa"
        anchorX="center"
        rotation={[-Math.PI / 4, 0, 0]}
        maxWidth={1}
      >
        {data.name}
      </Text>

      {/* 값 표시 */}
      <Text
        position={[0, animatedHeight + 0.3, 0]}
        fontSize={0.22}
        color="#ffffff"
        anchorX="center"
        fontWeight="bold"
      >
        {data.value.toString()}
      </Text>

      {/* 호버 시 상세 정보 */}
      {hovered && (
        <Html position={[0, animatedHeight + 0.8, 0]} center>
          <div className="bg-zinc-900/95 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap border border-zinc-700 shadow-2xl backdrop-blur-sm">
            <div className="font-bold text-base">{data.name}</div>
            <div className="text-zinc-400">{data.value}</div>
          </div>
        </Html>
      )}
    </group>
  );
}

// 그리드 바닥
function GridFloor() {
  return (
    <group>
      {/* 메인 바닥 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* 그리드 라인 */}
      {Array.from({ length: 11 }).map((_, i) => (
        <mesh
          key={`grid-x-${i}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[i - 5, 0.01, 0]}
        >
          <planeGeometry args={[0.01, 6]} />
          <meshBasicMaterial color="#27272a" />
        </mesh>
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh
          key={`grid-z-${i}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.01, i - 3]}
        >
          <planeGeometry args={[10, 0.01]} />
          <meshBasicMaterial color="#27272a" />
        </mesh>
      ))}
    </group>
  );
}

// Y축 스케일
function YAxisScale({ maxValue }: { maxValue: number }) {
  const steps = 5;

  return (
    <group position={[-5.5, 0, 0]}>
      {Array.from({ length: steps + 1 }).map((_, i) => {
        const value = (maxValue / steps) * i;
        const y = (value / maxValue) * 4;
        return (
          <group key={`scale-${i}`}>
            <mesh position={[0, y, 0]}>
              <boxGeometry args={[0.3, 0.02, 0.02]} />
              <meshBasicMaterial color="#3f3f46" />
            </mesh>
            <Text
              position={[-0.3, y, 0]}
              fontSize={0.15}
              color="#71717a"
              anchorX="right"
              anchorY="middle"
            >
              {Math.round(value).toString()}
            </Text>
          </group>
        );
      })}
    </group>
  );
}

// 메인 씬
function Scene({ data, title, maxValue, showLabels = true }: BarChart3DProps) {
  const calculatedMax = maxValue || Math.max(...data.map((d) => d.value)) * 1.2;

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
      <pointLight position={[-5, 5, -5]} intensity={0.3} color="#10b981" />

      {/* 타이틀 */}
      {title && (
        <Text
          position={[0, 5.5, 0]}
          fontSize={0.35}
          color="#ffffff"
          anchorX="center"
          fontWeight="bold"
        >
          {title}
        </Text>
      )}

      <GridFloor />
      <YAxisScale maxValue={calculatedMax} />

      {/* 막대들 */}
      <group position={[0, 0, 0]}>
        {data.map((item, index) => (
          <Bar3D
            key={item.name}
            data={item}
            index={index}
            maxValue={calculatedMax}
            totalBars={data.length}
          />
        ))}
      </group>

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        enableRotate={true}
        minPolarAngle={0.3}
        maxPolarAngle={Math.PI / 2.2}
        minDistance={6}
        maxDistance={15}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

// 래퍼 컴포넌트
export default function BarChart3D(props: BarChart3DProps) {
  return (
    <div className="w-full h-[400px] bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 relative">
      <Canvas
        camera={{ position: [6, 5, 6], fov: 45 }}
        shadows
        gl={{ antialias: true }}
      >
        <Scene {...props} />
      </Canvas>
      <div className="absolute bottom-3 right-3 text-xs text-zinc-500">
        자동 회전 중 | 드래그로 조작
      </div>
    </div>
  );
}
