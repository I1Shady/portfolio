import { Suspense, useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import "./world.css";

function Railway() {
  const sleepers = useMemo(() => Array.from({ length: 112 }, (_, i) => 82 - i * 1.55), []);
  return <group>
    <mesh position={[0, -0.04, -5]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[5.2, 190]}/>
      <meshStandardMaterial color="#302a32" roughness={1}/>
    </mesh>
    {sleepers.map((z, i) => <mesh key={i} position={[0, 0.055, z]}>
      <boxGeometry args={[3.15, 0.14, 0.34]}/>
      <meshStandardMaterial color={i % 3 === 0 ? "#725344" : "#554039"} roughness={0.96}/>
    </mesh>)}
    {[-0.86, 0.86].map((x) => <group key={x} position={[x, 0.19, -5]}>
      <mesh><boxGeometry args={[0.15, 0.22, 190]}/><meshStandardMaterial color="#a8a5a2" metalness={0.72} roughness={0.34}/></mesh>
      <mesh position={[0, 0.125, 0]}><boxGeometry args={[0.27, 0.055, 190]}/><meshStandardMaterial color="#c0bbb4" metalness={0.78} roughness={0.28}/></mesh>
    </group>)}
    <mesh position={[0, -0.015, -5]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[15, 190]}/>
      <meshBasicMaterial color="#211a25"/>
    </mesh>
  </group>;
}
function Mountains() {
  const peaks = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ x: (i - 11) * 8, h: 5 + (i * 7 % 9), z: -35 - (i % 3) * 8 })), []);
  return <group>{peaks.map((p, i) => <mesh key={i} position={[p.x, p.h / 2 - 1, p.z]}><coneGeometry args={[7, p.h, 5]}/><meshStandardMaterial color={i % 2 ? "#30243b" : "#39253d"} flatShading/></mesh>)}</group>;
}
function PolyforkModel({ url, position, rotation = [0, 0, 0], scale = 1 }: {
  url: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={model} position={position} rotation={rotation} scale={scale} />;
}

const ASSETS = {
  camperTrailer: "https://polyfork.dev/cdn/camper-trailer-b2f706.glb",
  gasPump: "https://polyfork.dev/cdn/gas-pump-5014a8.glb",
  motelOffice: "https://polyfork.dev/cdn/motel-office-104c3a.glb",
  motelRooms: "https://polyfork.dev/cdn/motel-room-run-089f71.glb",
  pumpCanopy: "https://polyfork.dev/cdn/pump-island-canopy-c3aa62.glb",
};

function RoadsideAssets() {
  return <Suspense fallback={null}>
    <group>
      <PolyforkModel url={ASSETS.camperTrailer} position={[5, 0, -10]} rotation={[0, Math.PI / 2, 0]} />
      <PolyforkModel url={ASSETS.pumpCanopy} position={[-5, 0, -12]} />
      <PolyforkModel url={ASSETS.gasPump} position={[-7.3, 0, -11.2]} rotation={[0, Math.PI / 2, 0]} />
      <PolyforkModel url={ASSETS.gasPump} position={[-2.8, 0, -11.2]} rotation={[0, Math.PI / 2, 0]} />
      <PolyforkModel url={ASSETS.motelOffice} position={[-13, 0, -19]} rotation={[0, Math.PI, 0]} />
      <PolyforkModel url={ASSETS.motelRooms} position={[-30, 0, -19]} rotation={[0, Math.PI, 0]} />
    </group>
  </Suspense>;
}
function WaterTower() {
  return <group position={[12,0,-17]}>
    {[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,z],i)=><mesh key={i} position={[x*0.7,2.4,z*0.7]}><cylinderGeometry args={[0.08,0.12,4.8,6]}/><meshStandardMaterial color="#504052" metalness={0.55}/></mesh>)}
    <mesh position={[0,5.1,0]}><cylinderGeometry args={[1.65,1.5,2.2,12]}/><meshStandardMaterial color="#574052" metalness={0.35}/></mesh>
    <mesh position={[0,6.25,0]}><coneGeometry args={[1.7,0.45,12]}/><meshStandardMaterial color="#382b40"/></mesh>
  </group>;
}
function Character({ onMove }: { onMove: (moving: boolean) => void }) {
  const root = useRef<THREE.Group>(null);
  const keys = useRef<Record<string, boolean>>({});
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    const down = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = true; };
    const up = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    window.addEventListener("keydown", down); window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);
  useFrame((state, delta) => {
    if (!root.current) return;
    const k = keys.current;
    // Coerce key states to booleans before converting to numbers.
    // Number(undefined) is NaN, which previously made the character move
    // continuously and poisoned the camera position even when no key was pressed.
    const dx = Number(!!(k.d || k.arrowright)) - Number(!!(k.a || k.arrowleft));
    const dz = Number(!!(k.s || k.arrowdown)) - Number(!!(k.w || k.arrowup));
    const active = dx !== 0 || dz !== 0;
    if (active) {
      const direction = new THREE.Vector3(dx, 0, dz).normalize();
      root.current.position.addScaledVector(direction, Math.min(delta, 0.04) * 5);
      root.current.position.x = THREE.MathUtils.clamp(root.current.position.x, -12, 12);
      root.current.position.z = THREE.MathUtils.clamp(root.current.position.z, -22, 12);
      root.current.rotation.y = Math.atan2(direction.x, direction.z);
    }
    const bob = active ? Math.sin(state.clock.elapsedTime * 10) * 0.045 : Math.sin(state.clock.elapsedTime * 1.8) * 0.012;
    root.current.position.y = bob;
    if (active !== moving) { setMoving(active); onMove(active); }
    const target = new THREE.Vector3(root.current.position.x + 0.5, 4.2, root.current.position.z + 8.5);
    state.camera.position.lerp(target, 1 - Math.exp(-delta * 3.2));
    state.camera.lookAt(root.current.position.x, 1.2, root.current.position.z - 1.5);
  });
  return <group ref={root} position={[0,0,4]}>
    <group position={[0,0.9,0]}>
      <mesh position={[0,0.7,0]} castShadow><capsuleGeometry args={[0.43,0.8,4,8]}/><meshStandardMaterial color="#24212a" roughness={0.95}/></mesh>
      <mesh position={[0,1.62,0]} castShadow><sphereGeometry args={[0.34,12,10]}/><meshStandardMaterial color="#c68e70" roughness={0.9}/></mesh>
      <mesh position={[0,1.9,0]} castShadow><sphereGeometry args={[0.37,12,8,0,Math.PI*2,0,Math.PI*0.48]}/><meshStandardMaterial color="#17151c" roughness={1}/></mesh>
      <mesh position={[0,2.02,0]}><cylinderGeometry args={[0.37,0.37,0.12,12]}/><meshStandardMaterial color="#17151c"/></mesh>
      {[-0.25,0.25].map(x=><mesh key={x} position={[x,-0.05,0]} castShadow><capsuleGeometry args={[0.14,0.65,3,6]}/><meshStandardMaterial color="#17151c"/></mesh>)}
      {[-0.48,0.48].map(x=><mesh key={x} position={[x,0.72,0]} rotation={[0,0,x*0.25]} castShadow><capsuleGeometry args={[0.13,0.7,3,6]}/><meshStandardMaterial color="#29232d"/></mesh>)}
      {[-0.25,0.25].map(x=><mesh key={x} position={[x,-0.48,0.16]} castShadow><boxGeometry args={[0.27,0.12,0.48]}/><meshStandardMaterial color="#b7a49a"/></mesh>)}
    </group>
  </group>;
}
function Scene({ onMove }: { onMove: (moving: boolean) => void }) {
  return <>
    <color attach="background" args={["#160f24"]}/><fog attach="fog" args={["#24162f", 18, 68]}/>
    <ambientLight intensity={0.7}/><directionalLight position={[-8,14,8]} intensity={2.1} color="#ffc18d"/>
    <pointLight position={[0,8,-25]} intensity={28} distance={42} color="#c54dff"/>
    <mesh position={[0,13,-48]}><sphereGeometry args={[5,24,24]}/><meshBasicMaterial color="#f5a6bf"/></mesh>
    <Stars radius={85} depth={45} count={260} factor={3} saturation={0.25} fade speed={0.15}/>
    <Railway/><Mountains/><RoadsideAssets/><WaterTower/>
    <Character onMove={onMove}/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.08,0]} receiveShadow><planeGeometry args={[200,200]}/><meshStandardMaterial color="#392b35" roughness={1}/></mesh>
    <Float speed={0.35} floatIntensity={0.08}><mesh position={[-13,3,-22]}><sphereGeometry args={[0.15,8,8]}/><meshBasicMaterial color="#c46bff"/></mesh></Float>
  </>;
}
export default function App() {
  const [moving, setMoving] = useState(false);
  const [panel, setPanel] = useState<"home"|"about"|"projects"|"skills"|"contact">("home");
  return <main className="world-app">
    <Canvas
      className="world-canvas"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0 }}
      dpr={[1,1.15]}
      camera={{ position:[0,5,14], fov:52, near:0.1, far:180 }}
      gl={{ antialias:false, powerPreference:"high-performance", alpha:false }}
      shadows={false}
      onCreated={({ camera, gl }) => {
        camera.lookAt(0, 1, -8);
        gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.15));
      }}
    >
      <Scene onMove={setMoving}/>
    </Canvas>
    <header className="world-header"><a className="world-logo" href="#home">Y.A<span>.</span></a><nav>{(["home","about","projects","skills","contact"] as const).map(item=><button key={item} className={panel===item?"active":""} onClick={()=>setPanel(item)}>{item}</button>)}</nav></header>
    <section className="world-copy">
      <span className="world-kicker">HEY, I'M</span><h1>Younes <em>Azadi</em></h1><p className="world-role">Developer <b>/</b> Trader <b>/</b> Dreamer</p>
      <p className="world-description">{panel==="home" ? "Building useful things, breaking boundaries, and exploring the unknown." : panel==="about" ? "I work across web security, software development, and practical automation." : panel==="projects" ? "TradeLog · PriceAlert · Recon Toolkit" : panel==="skills" ? "Web security · Rust · Go · Python · TypeScript · Linux" : "Have an interesting project? Let's talk."}</p>
      <button className="world-cta" onClick={()=>setPanel(panel==="home"?"projects":"home")}>{panel==="home"?"EXPLORE MY WORLD":"BACK TO HOME"} <span>↗</span></button>
    </section>
    <div className="world-controls"><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> MOVE</span><span>↗ LOOK AROUND</span><span className="movement-state">{moving?"WALKING":"IDLE"}</span></div>
    <div className="world-scroll">SCROLL TO EXPLORE <i/></div>
    <div className="world-vignette"/>
  </main>;
}
