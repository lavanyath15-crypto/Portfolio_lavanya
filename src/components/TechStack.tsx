import * as THREE from "three";
import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  BallCollider,
  Physics,
  RigidBody,
  RapierRigidBody,
} from "@react-three/rapier";

const labels: [string, string][] = [
  ["Java", "#ff9f45"],
  ["Python", "#ffd43b"],
  ["C++", "#6ec1ff"],
  ["React", "#6fe3a1"],
  ["FastAPI", "#c3a6ff"],
  ["Firebase", "#ff7bac"],
  ["Supabase", "#6fe3a1"],
  ["ESP32", "#ffffff"],
  ["Android", "#ffd43b"],
  ["TypeScript", "#6ec1ff"],
];

// Flat colour with the label printed on both sides of the ball.
const createMaterial = ([label, color]: [string, string]) => {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1024, 512);
  ctx.fillStyle = "#111";
  ctx.font = "900 100px 'Arial Black', Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 256, 256, 330);
  ctx.fillText(label, 768, 256, 330);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return new THREE.MeshBasicMaterial({ map, toneMapped: false });
};

const materials = labels.map(createMaterial);
const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);
// Slightly larger ball drawn inside-out: a cheap cartoon outline.
const outlineMaterial = new THREE.MeshBasicMaterial({
  color: "#111111",
  side: THREE.BackSide,
  toneMapped: false,
});
const r = THREE.MathUtils.randFloatSpread;

const spheres = [...Array(30)].map((_, i) => ({
  scale: [0.8, 1, 0.9, 1.15, 1][Math.floor(Math.random() * 5)],
  material: materials[i % materials.length],
  position: [r(20), r(20) - 25, r(20) - 10] as [number, number, number],
  rotation: [r(0.4), r(0.6), r(0.5)] as [number, number, number],
}));

type SphereProps = (typeof spheres)[number] & { isActive: boolean };

function SphereGeo({
  scale,
  material,
  position,
  rotation,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);
  const vec = useRef(new THREE.Vector3());

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;
    const force = Math.min(0.1, delta) * scale;
    const impulse = vec.current.copy(api.current.translation()).normalize();
    impulse.set(
      impulse.x * -50 * force,
      impulse.y * -150 * force,
      impulse.z * -50 * force
    );
    api.current.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      lockRotations
      friction={0.2}
      position={position}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <mesh
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={rotation}
      >
        <mesh
          scale={1.05}
          geometry={sphereGeometry}
          material={outlineMaterial}
        />
      </mesh>
    </RigidBody>
  );
}

function Pointer({ isActive }: { isActive: boolean }) {
  const ref = useRef<RapierRigidBody>(null);
  const vec = useRef(new THREE.Vector3());

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const target = new THREE.Vector3(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      0
    );
    ref.current?.setNextKinematicTranslation(vec.current.lerp(target, 0.2));
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setIsActive(entry.isIntersecting)
    );
    observer.observe(sectionRef.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="techstack" ref={sectionRef}>
      <h2>My Techstack</h2>
      <Canvas
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        className="tech-canvas"
      >
        <Physics gravity={[0, 0, 0]}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo key={i} {...props} isActive={isActive} />
          ))}
        </Physics>
      </Canvas>
    </div>
  );
};

export default TechStack;
