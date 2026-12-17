"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, OrbitControls } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { Wine } from "@/lib/content";

// Profilo di una bordolese, rivoluzionato attorno all'asse Y.
const PROFILE = [
  [0, 0], [0.36, 0], [0.38, 0.03], [0.385, 1.55], [0.37, 1.72], [0.3, 1.92], [0.19, 2.1],
  [0.135, 2.28], [0.13, 2.72], [0.145, 2.75], [0.145, 2.82], [0, 2.82],
].map(([x, y]) => new THREE.Vector2(x, y));

function useLabel(wine: Wine) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    const g = c.getContext("2d")!;
    g.fillStyle = wine.label;
    g.fillRect(0, 0, c.width, c.height);
    // Il fronte dell'etichetta è al centro della texture (u = 0.5).
    const cx = 512;
    g.strokeStyle = "#b48c48";
    g.lineWidth = 3;
    g.strokeRect(cx - 190, 40, 380, 432);
    g.fillStyle = "#1e352b";
    g.textAlign = "center";
    g.font = "500 22px Georgia, serif";
    g.fillText("TENUTE LU SPADA", cx, 100);
    g.font = "italic 600 64px Georgia, serif";
    g.fillStyle = wine.type === "Rosso" || wine.type === "Red" ? "#4e1621" : "#1e352b";
    g.fillText(wine.name, cx, 250);
    g.fillStyle = "#1e352b";
    g.font = "400 26px Georgia, serif";
    g.fillText(wine.grape, cx, 320);
    g.font = "400 20px Georgia, serif";
    g.fillText(wine.denomination, cx, 380);
    g.fillStyle = "#b48c48";
    g.fillRect(cx - 40, 418, 80, 2);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [wine]);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

function BottleModel({ wine }: { wine: Wine }) {
  const label = useLabel(wine);
  const lathe = useMemo(() => new THREE.LatheGeometry(PROFILE, 64), []);
  const liquid = useMemo(
    () => new THREE.LatheGeometry(PROFILE.slice(0, 5).map((v, i) => new THREE.Vector2(i === 0 ? 0 : v.x - 0.03, Math.min(v.y, 1.6))), 48),
    [],
  );
  return (
    <group position={[0, -1.4, 0]}>
      <mesh geometry={lathe}>
        <meshPhysicalMaterial color={wine.glass} roughness={0.08} metalness={0} clearcoat={1} transparent opacity={0.82} envMapIntensity={1.4} />
      </mesh>
      <mesh geometry={liquid} scale={[0.98, 1, 0.98]}>
        <meshStandardMaterial color={wine.liquid} roughness={0.3} transparent opacity={0.92} />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.392, 0.392, 0.9, 64, 1, true, -Math.PI * 0.8, Math.PI * 1.6]} />
        <meshStandardMaterial map={label} roughness={0.65} side={THREE.DoubleSide} />
      </mesh>
      {/* Capsula */}
      <mesh position={[0, 2.62, 0]}>
        <cylinderGeometry args={[0.15, 0.142, 0.42, 32]} />
        <meshStandardMaterial color="#b48c48" metalness={0.85} roughness={0.3} />
      </mesh>
    </group>
  );
}

export default function Bottle({ wine, active }: { wine: Wine; active: boolean }) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.75]} camera={{ position: [0, 0.2, 5.2], fov: 32 }} aria-hidden>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} color="#fff1dc" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3} position={[2, 2, 3]} scale={[2, 5, 1]} color="#fff5e6" />
        <Lightformer form="rect" intensity={2} position={[-3, 0, 2]} scale={[1, 6, 1]} color="#e6dcc6" />
        <Lightformer form="ring" intensity={1.5} position={[0, 4, -3]} scale={3} color="#d4b67a" />
      </Environment>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.35}>
        <BottleModel wine={wine} />
      </Float>
      <ContactShadows position={[0, -1.45, 0]} opacity={0.35} scale={4} blur={2.4} far={2} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />
    </Canvas>
  );
}
