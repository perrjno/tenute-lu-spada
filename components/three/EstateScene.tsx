"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Sky } from "@react-three/drei";
import { MutableRefObject, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { APPIA_X, LAKE, height, inPlot, plots } from "./terrain";
type Poi = { id: string; title: string; pos: [number, number, number]; text: string };

type Props = {
  pois: Poi[];
  progress: MutableRefObject<number>;
  active: boolean;
  lite: boolean;
  onPoi: (id: string) => void;
  showPois: boolean;
};

// Rng deterministico: la tenuta è sempre la stessa a ogni visita.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function Ground() {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(260, 260, 150, 150);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);
    const soil = new THREE.Color("#8d4f33");
    const grass = new THREE.Color("#6f7a3f");
    const dry = new THREE.Color("#a89562");
    const sand = new THREE.Color("#cdb98d");
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, height(x, z));
      const n = 0.5 + 0.5 * Math.sin(x * 0.3) * Math.cos(z * 0.27);
      const dl = Math.hypot(x - LAKE.x, z - LAKE.z);
      if (inPlot(x, z)) c.copy(soil).lerp(dry, n * 0.25);
      else if (dl < LAKE.r + 3) c.copy(sand).lerp(grass, Math.max(0, (dl - LAKE.r) / 3));
      else if (z < -62) c.copy(sand);
      else c.copy(grass).lerp(dry, n * 0.6);
      colors.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.95} />
    </mesh>
  );
}

function Water() {
  const lake = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (lake.current) (lake.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.08 + 0.04 * Math.sin(clock.elapsedTime * 0.8);
  });
  return (
    <group>
      <mesh ref={lake} rotation-x={-Math.PI / 2} position={[LAKE.x, -1.1, LAKE.z]}>
        <circleGeometry args={[LAKE.r + 1, 64]} />
        <meshStandardMaterial color="#4f7f7a" roughness={0.12} metalness={0.35} emissive="#f0c58a" emissiveIntensity={0.1} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, -3.4, -140]}>
        <planeGeometry args={[600, 140]} />
        <meshStandardMaterial color="#3b6b7c" roughness={0.18} metalness={0.4} />
      </mesh>
    </group>
  );
}

function Vines({ lite }: { lite: boolean }) {
  const alberello = useRef<THREE.InstancedMesh>(null);
  const spalliera = useRef<THREE.InstancedMesh>(null);
  const { a, s } = useMemo(() => {
    const a: number[][] = [];
    const s: number[][] = [];
    const step = lite ? 1.35 : 1;
    for (const p of plots) {
      const rowGap = (p.kind === "alberello" ? 2.2 : 2.6) * step;
      const plantGap = (p.kind === "alberello" ? 2 : 1.3) * step;
      for (let x = p.x - p.w / 2; x <= p.x + p.w / 2; x += rowGap)
        for (let z = p.z - p.d / 2; z <= p.z + p.d / 2; z += plantGap)
          (p.kind === "alberello" ? a : s).push([x, height(x, z), z]);
    }
    return { a, s };
  }, [lite]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const sc = new THREE.Vector3();
    const col = new THREE.Color();
    const r = rng(7);
    a.forEach(([x, y, z], i) => {
      const k = 0.8 + r() * 0.4;
      q.setFromEuler(new THREE.Euler(0, r() * Math.PI, 0));
      sc.set(k, k * 0.85, k);
      m.compose(new THREE.Vector3(x, y + 0.55 * k, z), q, sc);
      alberello.current!.setMatrixAt(i, m);
      alberello.current!.setColorAt(i, col.set("#4c6a2a").offsetHSL((r() - 0.5) * 0.05, 0, (r() - 0.5) * 0.1));
    });
    s.forEach(([x, y, z], i) => {
      q.identity();
      sc.set(0.55, 1, 1.25);
      m.compose(new THREE.Vector3(x, y + 0.8, z), q, sc);
      spalliera.current!.setMatrixAt(i, m);
      spalliera.current!.setColorAt(i, col.set("#56742f").offsetHSL((r() - 0.5) * 0.06, 0, (r() - 0.5) * 0.12));
    });
    [alberello, spalliera].forEach((ref) => {
      ref.current!.instanceMatrix.needsUpdate = true;
      if (ref.current!.instanceColor) ref.current!.instanceColor.needsUpdate = true;
    });
  }, [a, s]);

  return (
    <>
      <instancedMesh ref={alberello} args={[undefined, undefined, a.length]} castShadow>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial roughness={0.9} flatShading />
      </instancedMesh>
      <instancedMesh ref={spalliera} args={[undefined, undefined, s.length]} castShadow>
        <boxGeometry args={[1, 1.1, 1]} />
        <meshStandardMaterial roughness={0.9} />
      </instancedMesh>
    </>
  );
}

function Trees({ lite }: { lite: boolean }) {
  const crowns = useRef<THREE.InstancedMesh>(null);
  const trunks = useRef<THREE.InstancedMesh>(null);
  const items = useMemo(() => {
    const r = rng(42);
    const out: { x: number; z: number; pine: boolean; k: number }[] = [];
    // Pini lungo l'Appia
    for (let z = -60; z <= 70; z += lite ? 9 : 6) {
      out.push({ x: APPIA_X - 3.2, z: z + r() * 2, pine: true, k: 0.9 + r() * 0.3 });
      if (r() > 0.4) out.push({ x: APPIA_X + 3.2, z: z + r() * 2, pine: true, k: 0.9 + r() * 0.3 });
    }
    // Ulivi e macchia sparsi
    let n = 0;
    while (n < (lite ? 110 : 220)) {
      const x = (r() - 0.5) * 230;
      const z = (r() - 0.5) * 120 - 5;
      if (inPlot(x, z) || Math.hypot(x - LAKE.x, z - LAKE.z) < LAKE.r + 2 || Math.abs(x - APPIA_X) < 4 || Math.hypot(x - 2, z + 6) < 14) continue;
      out.push({ x, z, pine: false, k: 0.7 + r() * 0.6 });
      n++;
    }
    return out;
  }, [lite]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const col = new THREE.Color();
    items.forEach((t, i) => {
      const y = height(t.x, t.z);
      const trunkH = t.pine ? 5 * t.k : 1.6 * t.k;
      m.compose(new THREE.Vector3(t.x, y + trunkH / 2, t.z), q, new THREE.Vector3(t.pine ? 0.35 : 0.45, trunkH, t.pine ? 0.35 : 0.45));
      trunks.current!.setMatrixAt(i, m);
      const s = t.pine ? new THREE.Vector3(3.2 * t.k, 1.1 * t.k, 3.2 * t.k) : new THREE.Vector3(1.8 * t.k, 1.4 * t.k, 1.8 * t.k);
      m.compose(new THREE.Vector3(t.x, y + trunkH + s.y * 0.4, t.z), q, s);
      crowns.current!.setMatrixAt(i, m);
      crowns.current!.setColorAt(i, col.set(t.pine ? "#2f4a2a" : "#7d8a5c"));
    });
    trunks.current!.instanceMatrix.needsUpdate = true;
    crowns.current!.instanceMatrix.needsUpdate = true;
    if (crowns.current!.instanceColor) crowns.current!.instanceColor.needsUpdate = true;
  }, [items]);

  return (
    <>
      <instancedMesh ref={trunks} args={[undefined, undefined, items.length]}>
        <cylinderGeometry args={[0.5, 0.7, 1, 6]} />
        <meshStandardMaterial color="#5a4632" roughness={1} />
      </instancedMesh>
      <instancedMesh ref={crowns} args={[undefined, undefined, items.length]} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial roughness={0.9} flatShading />
      </instancedMesh>
    </>
  );
}

function Appia() {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(4, 150, 2, 80);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + APPIA_X;
      const z = pos.getZ(i) + 5;
      pos.setXYZ(i, x, height(x, z) + 0.08, z);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} receiveShadow>
      <meshStandardMaterial color="#cbb894" roughness={1} />
    </mesh>
  );
}

function Masseria() {
  const y = height(2, -6);
  // Colori della masseria reale (foto del sito): intonaco rosso e pergolato in legno scuro.
  const stone = <meshStandardMaterial color="#8a2d33" roughness={0.85} />;
  const wood = <meshStandardMaterial color="#3a2a22" roughness={0.9} />;
  return (
    <group position={[2, y, -6]} rotation-y={0.25}>
      <mesh position={[0, 2.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[12, 4.4, 7]} />
        {stone}
      </mesh>
      <mesh position={[-4, 5.4, -1]} castShadow>
        <boxGeometry args={[4, 2.2, 4]} />
        {stone}
      </mesh>
      <mesh position={[8.5, 1.5, 1]} castShadow>
        <boxGeometry args={[5, 3, 5]} />
        {stone}
      </mesh>
      {/* Terrazza vista lago */}
      <mesh position={[-1, 4.55, 0]}>
        <boxGeometry args={[12.2, 0.3, 7.2]} />
        <meshStandardMaterial color="#d8ccb2" />
      </mesh>
      {/* Pergolato della corte con le lucine */}
      <mesh position={[0, 3.2, 6]} castShadow>
        <boxGeometry args={[12, 0.15, 4.5]} />
        {wood}
      </mesh>
      {[-5.8, -2, 2, 5.8].map((x) => (
        <mesh key={x} position={[x, 1.6, 8.1]}>
          <boxGeometry args={[0.2, 3.2, 0.2]} />
          {wood}
        </mesh>
      ))}
      {[-4.5, -1.5, 1.5, 4.5].map((x) => (
        <mesh key={`l${x}`} position={[x, 3.05, 6]}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial color="#ffd89a" emissive="#ffc670" emissiveIntensity={2} />
        </mesh>
      ))}
      {/* Muro della corte */}
      {[[0, 0.6, 7.5, 18, 1.2, 0.5], [-9, 0.6, 3.5, 0.5, 1.2, 8], [11, 0.6, 3.5, 0.5, 1.2, 8]].map((b, i) => (
        <mesh key={i} position={[b[0], b[1], b[2]]}>
          <boxGeometry args={[b[3], b[4], b[5]]} />
          {stone}
        </mesh>
      ))}
      {/* Finestre e portale */}
      {[-4, -1, 2, 5].map((x) => (
        <mesh key={x} position={[x, 2.6, 3.52]}>
          <planeGeometry args={[0.8, 1.2]} />
          <meshStandardMaterial color="#3b2a20" emissive="#f4b866" emissiveIntensity={0.35} />
        </mesh>
      ))}
      <mesh position={[0.5, 1.2, 3.52]}>
        <planeGeometry args={[1.6, 2.4]} />
        <meshStandardMaterial color="#4a3324" />
      </mesh>
    </group>
  );
}

function Birds({ lite }: { lite: boolean }) {
  const group = useRef<THREE.Group>(null);
  const count = lite ? 8 : 16;
  const wing = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, -0.9, 0, -0.3, 0, 0, 0.4, 0, 0, 0, 0.9, 0, -0.3, 0, 0, 0.4], 3));
    g.computeVertexNormals();
    return g;
  }, []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    group.current?.children.forEach((b, i) => {
      const a = t * 0.12 + (i / count) * Math.PI * 2;
      const r = 10 + (i % 4) * 3;
      b.position.set(LAKE.x + Math.cos(a) * r, 7 + (i % 3) * 1.5 + Math.sin(t + i) * 0.4, LAKE.z + Math.sin(a) * r);
      b.rotation.y = -a;
      b.scale.y = 1 + Math.sin(t * 9 + i) * 0.9;
    });
  });
  return (
    <group ref={group}>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i} geometry={wing}>
          <meshBasicMaterial color="#2a2a26" side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

// Percorso della camera: un fotogramma per capitolo del racconto.
const KEYS: { p: [number, number, number]; t: [number, number, number] }[] = [
  { p: [70, 30, 78], t: [0, 2, 0] },
  { p: [18, 9, 14], t: [2, 3, -6] },
  { p: [26, 4.5, 26], t: [14, 0.5, 13] },
  { p: [-10, 13, 16], t: [-36, 0, -14] },
  { p: [38, 8, 30], t: [24, 2, -50] },
  { p: [0, 78, 62], t: [0, 0, -4] },
];

function CameraRig({ progress }: { progress: MutableRefObject<number> }) {
  const { camera, pointer } = useThree();
  const pos = useMemo(() => new THREE.Vector3(...KEYS[0].p), []);
  const look = useMemo(() => new THREE.Vector3(...KEYS[0].t), []);
  const tmpP = useMemo(() => new THREE.Vector3(), []);
  const tmpT = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    const f = Math.min(Math.max(progress.current, 0), 1) * (KEYS.length - 1);
    const i = Math.min(Math.floor(f), KEYS.length - 2);
    let k = f - i;
    k = k * k * (3 - 2 * k);
    tmpP.set(...KEYS[i].p).lerp(new THREE.Vector3(...KEYS[i + 1].p), k);
    tmpT.set(...KEYS[i].t).lerp(new THREE.Vector3(...KEYS[i + 1].t), k);
    tmpP.x += pointer.x * 2.5;
    tmpP.y += pointer.y * 1.2;
    const damp = 1 - Math.exp(-dt * 3);
    pos.lerp(tmpP, damp);
    look.lerp(tmpT, damp);
    camera.position.copy(pos);
    camera.lookAt(look);
  });
  return null;
}

function Pois({ onPoi, pois }: { onPoi: (id: string) => void; pois: Poi[] }) {
  return (
    <>
      {pois.map((p) => (
        <Html key={p.id} position={p.pos} center zIndexRange={[20, 0]}>
          <button
            onClick={() => onPoi(p.id)}
            className="group flex items-center gap-2 whitespace-nowrap rounded-full bg-cillarese-deep/70 py-1.5 pl-1.5 pr-3 text-sm text-calce backdrop-blur-sm transition hover:bg-cillarese-deep"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full border border-oro-chiaro">
              <span className="h-1.5 w-1.5 rounded-full bg-oro-chiaro transition group-hover:scale-150" />
            </span>
            {p.title}
          </button>
        </Html>
      ))}
    </>
  );
}

export default function EstateScene({ progress, active, lite, onPoi, showPois, pois }: Props) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={lite ? [1, 1.3] : [1, 1.75]}
      camera={{ fov: 42, near: 0.5, far: 600, position: KEYS[0].p }}
      gl={{ antialias: !lite, powerPreference: "high-performance" }}
      shadows={!lite}
      aria-hidden
    >
      <color attach="background" args={["#e9c79a"]} />
      <fog attach="fog" args={["#e8c9a2", 70, 260]} />
      <Sky sunPosition={[-80, 9, -100]} turbidity={7} rayleigh={2.2} mieCoefficient={0.006} mieDirectionalG={0.9} distance={450} />
      <hemisphereLight args={["#ffe9c7", "#5a5a3a", 0.9]} />
      <directionalLight
        position={[-60, 30, -50]}
        intensity={2.4}
        color="#ffc98a"
        castShadow={!lite}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-70}
        shadow-camera-right={70}
        shadow-camera-top={70}
        shadow-camera-bottom={-70}
      />
      <Ground />
      <Water />
      <Appia />
      <Vines lite={lite} />
      <Trees lite={lite} />
      <Masseria />
      <Birds lite={lite} />
      <CameraRig progress={progress} />
      {showPois && <Pois onPoi={onPoi} pois={pois} />}
    </Canvas>
  );
}
