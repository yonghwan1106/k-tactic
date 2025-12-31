'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Line } from '@react-three/drei';
import { useRef, useMemo, useState } from 'react';
import * as THREE from 'three';

interface RadarDataPoint {
  axis: string;
  value: number;
}

interface TeamData {
  name: string;
  data: RadarDataPoint[];
  color: string;
}

interface RadarChart3DProps {
  teams: TeamData[];
  title?: string;
}

const TEAM_COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6', '#06b6d4'];

// 레이더 메쉬 생성
function RadarMesh({
  data,
  color,
  teamName,
  index,
}: {
  data: RadarDataPoint[];
  color: string;
  teamName: string;
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const lineRef = useRef<THREE.Line>(null);
  const [hovered, setHovered] = useState(false);

  const { geometry, points } = useMemo(() => {
    const numAxes = data.length;
    const angleStep = (Math.PI * 2) / numAxes;
    const pts: THREE.Vector3[] = [];
    const vertices: number[] = [];

    // 꼭지점 계산
    data.forEach((d, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const radius = (d.value / 100) * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = (d.value / 100) * 0.5 + index * 0.3; // 높이 차이로 팀 구분
      pts.push(new THREE.Vector3(x, y, z));
      vertices.push(x, y, z);
    });

    // Shape 생성
    const shape = new THREE.Shape();
    pts.forEach((pt, i) => {
      if (i === 0) {
        shape.moveTo(pt.x, pt.z);
      } else {
        shape.lineTo(pt.x, pt.z);
      }
    });
    shape.closePath();

    const geo = new THREE.ShapeGeometry(shape);

    return { geometry: geo, points: pts };
  }, [data, index]);

  useFrame((state) => {
    if (meshRef.current) {
      // 부드러운 부유 효과
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime + index) * 0.05;

      // 호버 시 크기 변화
      const targetScale = hovered ? 1.05 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
    }
  });

  const linePoints = useMemo(() => {
    return [...points, points[0]].map((p) => [p.x, p.y, p.z] as [number, number, number]);
  }, [points]);

  return (
    <group>
      {/* 메쉬 면 */}
      <mesh
        ref={meshRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, (data[0]?.value / 100) * 0.5 + index * 0.3, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <shapeGeometry args={[(() => {
          const shape = new THREE.Shape();
          points.forEach((pt, i) => {
            if (i === 0) shape.moveTo(pt.x, pt.z);
            else shape.lineTo(pt.x, pt.z);
          });
          shape.closePath();
          return shape;
        })()]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={hovered ? 0.5 : 0.3}
          side={THREE.DoubleSide}
          emissive={color}
          emissiveIntensity={hovered ? 0.3 : 0.1}
        />
      </mesh>

      {/* 외곽선 */}
      <Line
        points={linePoints}
        color={color}
        lineWidth={2}
      />

      {/* 꼭지점 마커 */}
      {points.map((pt, i) => (
        <mesh key={`point-${i}`} position={[pt.x, pt.y, pt.z]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

// 축 및 그리드
function RadarGrid({ axes }: { axes: string[] }) {
  const numAxes = axes.length;
  const angleStep = (Math.PI * 2) / numAxes;

  return (
    <group>
      {/* 동심원 그리드 */}
      {[0.5, 1, 1.5, 2].map((radius, i) => {
        const points: [number, number, number][] = [];
        for (let j = 0; j <= 64; j++) {
          const angle = (j / 64) * Math.PI * 2;
          points.push([Math.cos(angle) * radius, 0, Math.sin(angle) * radius]);
        }
        return (
          <Line
            key={`circle-${i}`}
            points={points}
            color="#27272a"
            lineWidth={1}
            transparent
            opacity={0.5}
          />
        );
      })}

      {/* 축 라인 및 라벨 */}
      {axes.map((axis, i) => {
        const angle = i * angleStep - Math.PI / 2;
        const x = Math.cos(angle) * 2;
        const z = Math.sin(angle) * 2;
        const labelX = Math.cos(angle) * 2.5;
        const labelZ = Math.sin(angle) * 2.5;

        return (
          <group key={`axis-${i}`}>
            <Line
              points={[[0, 0, 0], [x, 0, z]]}
              color="#3f3f46"
              lineWidth={1}
            />
            <Text
              position={[labelX, 0.3, labelZ]}
              fontSize={0.2}
              color="#a1a1aa"
              anchorX="center"
              anchorY="middle"
            >
              {axis}
            </Text>
          </group>
        );
      })}

      {/* 중앙 점 */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

// 범례
function Legend({ teams }: { teams: TeamData[] }) {
  return (
    <group position={[3, 1.5, 0]}>
      {teams.map((team, i) => (
        <group key={team.name} position={[0, -i * 0.4, 0]}>
          <mesh position={[-0.15, 0, 0]}>
            <boxGeometry args={[0.2, 0.2, 0.05]} />
            <meshStandardMaterial color={team.color} />
          </mesh>
          <Text
            position={[0.1, 0, 0]}
            fontSize={0.18}
            color="#e4e4e7"
            anchorX="left"
            anchorY="middle"
          >
            {team.name}
          </Text>
        </group>
      ))}
    </group>
  );
}

// 메인 씬
function Scene({ teams, title }: RadarChart3DProps) {
  const axes = teams[0]?.data.map((d) => d.axis) || [];

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={0.8} />
      <pointLight position={[-5, 5, -5]} intensity={0.3} color="#10b981" />

      {/* 타이틀 */}
      {title && (
        <Text
          position={[0, 3, 0]}
          fontSize={0.35}
          color="#ffffff"
          anchorX="center"
          fontWeight="bold"
        >
          {title}
        </Text>
      )}

      {/* 그리드 */}
      <RadarGrid axes={axes} />

      {/* 팀 데이터 */}
      {teams.map((team, index) => (
        <RadarMesh
          key={team.name}
          data={team.data}
          color={team.color}
          teamName={team.name}
          index={index}
        />
      ))}

      {/* 범례 */}
      <Legend teams={teams} />

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        enableRotate={true}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2.2}
        minDistance={4}
        maxDistance={12}
        autoRotate
        autoRotateSpeed={0.3}
      />
    </>
  );
}

// 래퍼 컴포넌트
export default function RadarChart3D(props: RadarChart3DProps) {
  return (
    <div className="w-full h-[450px] bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 relative">
      <Canvas
        camera={{ position: [4, 4, 4], fov: 45 }}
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
