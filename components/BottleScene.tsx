"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, useTexture } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { asset, variants, type VariantId } from "@/lib/data";

const H = 2; // bottle height in world units

type Profile = { aspect: number; profile: [number, number][] };

/** Lathe geometry built from the bottle photo's silhouette (see scripts/make-textures.py). */
function useBottleGeometry(profile: Profile | null, scale = 1) {
  return useMemo(() => {
    if (!profile) return null;
    const pts = [...profile.profile]
      .reverse() // bottom first so normals face outward and v=0 is the bottom of the label
      .map(([r, y]) => new THREE.Vector2(Math.max(r, 0.002) * H * scale, y * H - H / 2));
    pts.unshift(new THREE.Vector2(0.0001, pts[0].y));
    pts.push(new THREE.Vector2(0.0001, pts[pts.length - 1].y));
    // phiStart = PI puts the texture seam at the back
    return new THREE.LatheGeometry(pts, 128, Math.PI, Math.PI * 2);
  }, [profile, scale]);
}

function Bottle({ variant, reduce }: { variant: VariantId; reduce: boolean }) {
  const v = variants[variant];
  const [profile, setProfile] = useState<Profile | null>(null);
  useEffect(() => {
    let live = true;
    fetch(asset(v.profile))
      .then((r) => r.json())
      .then((p) => live && setProfile(p));
    return () => {
      live = false;
    };
  }, [v.profile]);

  const tex = useTexture(asset(v.texture));
  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    // Wrap the flat photo 1.6 times its width round the bottle: the full label faces the camera
    // and the join sits at the back, like a real label seam.
    tex.repeat.set(1.6, 1);
    tex.offset.x = 0.5 - 0.8;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
  }, [tex]);

  const body = useBottleGeometry(profile);
  const shell = useBottleGeometry(profile, 1.018);
  const group = useRef<THREE.Group>(null);
  const spin = useRef(0);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    if (!reduce) spin.current += dt * 0.45;
    // scroll adds a quarter turn per screen; pointer tilts the bottle
    const scroll = typeof window !== "undefined" ? window.scrollY / window.innerHeight : 0;
    const targetY = spin.current + scroll * Math.PI * 0.5 + state.pointer.x * 0.5;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.12, 4, dt);
    g.position.y = reduce ? 0 : Math.sin(state.clock.elapsedTime * 0.9) * 0.05;
  });

  if (!body || !shell) return null;
  return (
    <group ref={group}>
      {/* inside of the bottle: seen through the clear neck */}
      <mesh geometry={body} renderOrder={0}>
        <meshStandardMaterial map={tex} transparent side={THREE.BackSide} roughness={0.6} color="#cfe3da" />
      </mesh>
      {/* printed label */}
      <mesh geometry={body} renderOrder={1}>
        <meshPhysicalMaterial
          map={tex}
          transparent
          roughness={0.32}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={1.1}
        />
      </mesh>
      {/* clear PET shell: glossy reflections from the studio light panels */}
      <mesh geometry={shell} renderOrder={2}>
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.12}
          roughness={0.04}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.02}
          envMapIntensity={2.5}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/** Soft round sprite drawn on a canvas, used for mist. */
function makeSprite(draw: (c: CanvasRenderingContext2D, s: number) => void, size = 128) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  draw(cv.getContext("2d")!, size);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Cold mist drifting around the base of the bottle. */
function Mist({ reduce, count = 40 }: { reduce: boolean; count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const sprite = useMemo(
    () =>
      makeSprite((c, s) => {
        const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
        g.addColorStop(0, "rgba(255,255,255,.9)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = g;
        c.fillRect(0, 0, s, s);
      }),
    []
  );
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.35 + Math.random() * 0.9;
      positions.set([Math.cos(a) * r, -1 + Math.random() * 0.9, Math.sin(a) * r * 0.6], i * 3);
      speeds[i] = 0.05 + Math.random() * 0.12;
    }
    return { positions, speeds };
  }, [count]);

  useFrame((_, dt) => {
    if (reduce || !ref.current) return;
    const p = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      let y = p.getY(i) + speeds[i] * dt;
      if (y > 0.3) y = -1.05;
      p.setY(i, y);
      p.setX(i, p.getX(i) + Math.sin(y * 3 + i) * dt * 0.03);
    }
    p.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial map={sprite} size={0.9} sizeAttenuation transparent opacity={0.07} depthWrite={false} color="#e9fff6" />
    </points>
  );
}

/** Palm-leaf and coconut-flake particles that drift and spin. */
function Flakes({ reduce, kind, count }: { reduce: boolean; kind: "leaf" | "flake"; count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const tex = useMemo(
    () =>
      makeSprite((c, s) => {
        if (kind === "leaf") {
          c.translate(s / 2, s / 2);
          c.rotate(-0.6);
          c.fillStyle = "#3fae6e";
          c.beginPath();
          c.ellipse(0, 0, s * 0.12, s * 0.46, 0, 0, Math.PI * 2);
          c.fill();
          c.strokeStyle = "#1f6f45";
          c.lineWidth = s * 0.02;
          c.beginPath();
          c.moveTo(0, -s * 0.44);
          c.lineTo(0, s * 0.44);
          c.stroke();
        } else {
          c.fillStyle = "#fbfaf3";
          c.beginPath();
          c.moveTo(s * 0.2, s * 0.3);
          c.lineTo(s * 0.8, s * 0.2);
          c.lineTo(s * 0.7, s * 0.75);
          c.lineTo(s * 0.25, s * 0.7);
          c.closePath();
          c.fill();
        }
      }),
    [kind]
  );
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 4.2,
        y: (Math.random() - 0.5) * 3,
        z: -0.8 - Math.random() * 1.5,
        s: (kind === "leaf" ? 0.22 : 0.07) * (0.6 + Math.random() * 0.8),
        sp: 0.08 + Math.random() * 0.15,
        rot: Math.random() * Math.PI * 2,
        rs: (Math.random() - 0.5) * 1.2,
      })),
    [count, kind]
  );
  const m = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = reduce ? 0 : state.clock.elapsedTime;
    seeds.forEach((d, i) => {
      const y = ((d.y - t * d.sp + 1.5) % 3 + 3) % 3 - 1.5;
      m.position.set(d.x + Math.sin(t * 0.6 + i) * 0.15, y, d.z);
      m.rotation.set(t * d.rs * 0.5, t * d.rs, d.rot + t * d.rs);
      m.scale.setScalar(d.s);
      m.updateMatrix();
      mesh.setMatrixAt(i, m.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <planeGeometry args={[1, 1]} />
      <meshStandardMaterial map={tex} transparent alphaTest={0.3} side={THREE.DoubleSide} roughness={0.7} />
    </instancedMesh>
  );
}

/** A warm key light that follows the pointer, for moving highlights on the shell. */
function PointerLight() {
  const ref = useRef<THREE.PointLight>(null);
  useFrame((state, dt) => {
    const l = ref.current;
    if (!l) return;
    l.position.x = THREE.MathUtils.damp(l.position.x, state.pointer.x * 3, 3, dt);
    l.position.y = THREE.MathUtils.damp(l.position.y, state.pointer.y * 2 + 0.5, 3, dt);
  });
  return <pointLight ref={ref} position={[1.5, 1, 2.5]} intensity={6} color="#fff6e0" distance={8} />;
}

export default function BottleScene({
  variant,
  reduce,
  eventSource,
  active = true,
}: {
  active?: boolean;
  variant: VariantId;
  reduce: boolean;
  eventSource?: React.RefObject<HTMLElement | null>;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 4.4], fov: 32 }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
      aria-hidden
      eventSource={eventSource as React.RefObject<HTMLElement>}
      eventPrefix="client"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[-3, 4, 2]} intensity={1.6} color="#dffff2" />
      <PointerLight />
      <Suspense fallback={null}>
        <Bottle variant={variant} reduce={reduce} />
        <Mist reduce={reduce} />
        <Flakes reduce={reduce} kind="leaf" count={14} />
        <Flakes reduce={reduce} kind="flake" count={26} />
        <ContactShadows position={[0, -1.08, 0]} opacity={0.45} scale={4} blur={2.6} far={1.5} color="#02140e" />
        {/* Studio lighting built from light panels: no HDR download needed */}
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={3} position={[2.5, 1.5, 2]} scale={[1.2, 4, 1]} rotation-y={-Math.PI / 4} />
          <Lightformer form="rect" intensity={2} position={[-3, 0.5, 1]} scale={[0.6, 4, 1]} rotation-y={Math.PI / 3} color="#bff5e3" />
          <Lightformer form="ring" intensity={1.5} position={[0, 3, -2]} scale={2} color="#fff3d6" />
          <Lightformer form="rect" intensity={1} position={[0, -2, 2]} scale={[6, 0.4, 1]} rotation-x={-Math.PI / 2} />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
