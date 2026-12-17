"use client";

import { Canvas, useLoader } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, OrbitControls } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import * as THREE from "three";
import type { Wine } from "@/lib/content";

// Bordolese ricostruita sulle proporzioni delle foto ufficiali:
// il corpo cilindrico è alto circa 2,15 volte il suo diametro.
const R = 0.385;
const BODY_BOTTOM = 0.06;
const BODY_TOP = BODY_BOTTOM + 2 * R * 2.15;
const PROFILE = [
  [0, 0], [0.36, 0], [0.38, 0.03], [R, BODY_BOTTOM], [R, BODY_TOP], [0.37, BODY_TOP + 0.13], [0.3, BODY_TOP + 0.3],
  [0.19, BODY_TOP + 0.48], [0.135, BODY_TOP + 0.64], [0.13, BODY_TOP + 1.06], [0.145, BODY_TOP + 1.09], [0.145, BODY_TOP + 1.16], [0, BODY_TOP + 1.16],
].map(([x, y]) => new THREE.Vector2(x, y));
const TOP = BODY_TOP + 1.16;

function BottleModel({ wine }: { wine: Wine }) {
  // Etichetta vera: il corpo della bottiglia ritagliato dalla foto ufficiale (public/img/wrap).
  const wrap = useLoader(THREE.TextureLoader, `/img/wrap/${wine.slug}.jpg`);
  wrap.colorSpace = THREE.SRGBColorSpace;
  wrap.anisotropy = 8;
  const lathe = useMemo(() => new THREE.LatheGeometry(PROFILE, 72), []);
  const light = wine.type !== "Rosso" && wine.type !== "Red";
  return (
    <group position={[0, -TOP / 2, 0]}>
      <mesh geometry={lathe}>
        <meshPhysicalMaterial color={wine.glass} roughness={0.12} clearcoat={1} clearcoatRoughness={0.1} transparent opacity={light ? 0.88 : 0.97} envMapIntensity={1.3} />
      </mesh>
      {/* Metà frontale del corpo con la foto reale di vetro ed etichetta */}
      <mesh position={[0, (BODY_BOTTOM + BODY_TOP) / 2, 0]}>
        <cylinderGeometry args={[R + 0.003, R + 0.003, BODY_TOP - BODY_BOTTOM, 72, 1, true, -Math.PI / 2, Math.PI]} />
        <meshPhysicalMaterial map={wrap} roughness={0.35} clearcoat={0.6} clearcoatRoughness={0.2} envMapIntensity={0.6} />
      </mesh>
      {/* Capsula, colore preso dalla foto */}
      <mesh position={[0, TOP - 0.25, 0]}>
        <cylinderGeometry args={[0.15, 0.142, 0.5, 40]} />
        <meshStandardMaterial color={wine.cap} metalness={0.5} roughness={0.35} />
      </mesh>
    </group>
  );
}

export default function Bottle({ wine, active }: { wine: Wine; active: boolean }) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.75]} camera={{ position: [0, 0.1, 6.4], fov: 32 }} aria-hidden>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#fff1dc" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3} position={[2, 2, 3]} scale={[2, 5, 1]} color="#fff5e6" />
        <Lightformer form="rect" intensity={2} position={[-3, 0, 2]} scale={[1, 6, 1]} color="#e6dcc6" />
        <Lightformer form="ring" intensity={1.5} position={[0, 4, -3]} scale={3} color="#d4b67a" />
      </Environment>
      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.12} floatIntensity={0.3}>
          <BottleModel wine={wine} />
        </Float>
      </Suspense>
      <ContactShadows position={[0, -TOP / 2 - 0.05, 0]} opacity={0.35} scale={4} blur={2.4} far={2} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />
    </Canvas>
  );
}
