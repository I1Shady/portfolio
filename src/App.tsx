import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Text } from "@react-three/drei";
import * as THREE from "three";
import "./world.css";


function Neon({ position, size, color = "#c84cff", intensity = 3 }: { position:[number,number,number]; size:[number,number,number]; color?:string; intensity?:number }) {
  return <mesh position={position}>
    <boxGeometry args={size}/>
    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={intensity} toneMapped={false}/>
  </mesh>;
}
function Building() {
  const windows = Array.from({length:5},(_,i)=>i);
  return <group position={[-15,0,-15]}>
    <mesh position={[0,2.1,0]} castShadow receiveShadow><boxGeometry args={[17,4.2,9]}/><meshStandardMaterial color="#40313f" roughness={0.82}/></mesh>
    <mesh position={[0,4.35,0]} castShadow><boxGeometry args={[17.7,.28,9.7]}/><meshStandardMaterial color="#211a2a" metalness={.25} roughness={0.45}/></mesh>
    <mesh position={[0,4.52,0]}><boxGeometry args={[17.9,.12,9.9]}/><meshStandardMaterial color="#a43bd1" emissive="#a43bd1" emissiveIntensity={2.2}/></mesh>
    <Neon position={[0,4.48,4.86]} size={[17.5,.1,.12]} intensity={3.5}/>
    {windows.map((i)=><group key={i} position={[-6.3+i*3.15,1.9,4.56]}>
      <mesh castShadow><boxGeometry args={[2.1,2.15,.18]}/><meshStandardMaterial color="#171521" metalness={.35} roughness={.25}/></mesh>
      <mesh position={[0,0,.105]}><boxGeometry args={[1.82,1.86,.035]}/><meshStandardMaterial color={i===2?"#ffc27b":"#9d77ad"} emissive={i===2?"#ff9b46":"#6c2b9b"} emissiveIntensity={i===2?1.4:.38}/></mesh>
      <mesh position={[0,0,.14]}><boxGeometry args={[.07,2,.035]}/><meshStandardMaterial color="#29202e"/></mesh>
      <mesh position={[0,0,.14]}><boxGeometry args={[2,.07,.035]}/><meshStandardMaterial color="#29202e"/></mesh>
    </group>)}
    <mesh position={[-1.3,1.2,4.65]} castShadow><boxGeometry args={[1.7,2.4,.32]}/><meshStandardMaterial color="#17131d" roughness={.8}/></mesh>
    <mesh position={[4.2,1.25,4.68]}><boxGeometry args={[2.2,2.5,.12]}/><meshStandardMaterial color="#f4b46e" emissive="#ff9a42" emissiveIntensity={1.8}/></mesh>
    <mesh position={[0,3.55,4.72]}><boxGeometry args={[5.5,.55,.12]}/><meshStandardMaterial color="#211727"/></mesh>
    <Neon position={[0,3.55,4.81]} size={[5.1,.045,.035]} color="#bd54ff" intensity={2.5}/>
    <pointLight position={[4,3.4,6]} color="#ff9b51" intensity={18} distance={13}/>
    <pointLight position={[-3,4,5.5]} color="#bd43ff" intensity={22} distance={16}/>
  </group>;
}
function GasPumps() {
  return <group position={[-8,0,-9]}>
    <mesh position={[0,.18,0]}><boxGeometry args={[8,.36,3.5]}/><meshStandardMaterial color="#35303b" roughness={.8}/></mesh>
    {[-2.2,2.2].map((x,i)=><group key={i} position={[x,0,0]}>
      <mesh position={[0,1.2,0]} castShadow><boxGeometry args={[1.05,2.35,.8]}/><meshStandardMaterial color="#ded6d0" metalness={.25} roughness={.35}/></mesh>
      <mesh position={[0,1.42,.42]}><boxGeometry args={[.72,.52,.035]}/><meshStandardMaterial color="#171d25" emissive="#43c7ff" emissiveIntensity={.8}/></mesh>
      <mesh position={[0,.55,.43]}><boxGeometry args={[.58,.5,.04]}/><meshStandardMaterial color="#b737ed" emissive="#9d20d4" emissiveIntensity={1.6}/></mesh>
      <mesh position={[.62,1.12,.1]} rotation={[0,0,-.2]}><torusGeometry args={[.27,.045,8,18,Math.PI]}/><meshStandardMaterial color="#16151b" roughness={.4}/></mesh>
      <mesh position={[.78,.65,.1]}><boxGeometry args={[.07,.95,.07]}/><meshStandardMaterial color="#17151b"/></mesh>
    </group>)}
    <mesh position={[0,3.05,0]} castShadow><boxGeometry args={[10,.3,5.2]}/><meshStandardMaterial color="#2a2332" metalness={.3} roughness={.42}/></mesh>
    <Neon position={[0,2.88,2.62]} size={[9.8,.12,.08]} color="#c34bff" intensity={4}/>
    <mesh position={[0,3.65,0]}><boxGeometry args={[.25,1.1,.25]}/><meshStandardMaterial color="#38303f"/></mesh>
    <pointLight position={[0,3.4,2]} color="#c54aff" intensity={32} distance={17}/>
  </group>;
}
function RV() {
  return <group position={[10,0,-15]} rotation={[0,-.08,0]}>
    <mesh position={[0,1.65,0]} castShadow receiveShadow><boxGeometry args={[4.1,3.05,10.2]}/><meshStandardMaterial color="#c7c0b9" metalness={.24} roughness={.55}/></mesh>
    <mesh position={[0,3.23,-.1]}><boxGeometry args={[4.12,.16,9.8]}/><meshStandardMaterial color="#7b6a62" metalness={.3}/></mesh>
    <mesh position={[0,.85,0]}><boxGeometry args={[4.16,.22,10.25]}/><meshStandardMaterial color="#65545a"/></mesh>
    <mesh position={[0,1.1,5.12]} rotation={[.22,0,0]}><boxGeometry args={[3.9,1.55,.1]}/><meshStandardMaterial color="#22212a" metalness={.55} roughness={.22}/></mesh>
    <mesh position={[0,1.8,5.2]} rotation={[.22,0,0]}><boxGeometry args={[3.45,.65,.04]}/><meshStandardMaterial color="#242d38" metalness={.65} roughness={.18}/></mesh>
    {[-1.25,1.25].map((x,i)=><group key={i} position={[x,1.8,1.2]}>
      <mesh><boxGeometry args={[1.15,1.05,.05]}/><meshStandardMaterial color="#19232e" metalness={.5} roughness={.18}/></mesh>
      <mesh position={[0,0,.04]}><boxGeometry args={[1.02,.92,.025]}/><meshStandardMaterial color="#4d4351" emissive="#553064" emissiveIntensity={.2}/></mesh>
    </group>)}
    <mesh position={[0,1.2,-3.3]}><boxGeometry args={[4.12,.12,.18]}/><meshStandardMaterial color="#7b4a43"/></mesh>
    <mesh position={[0,2.55,5.17]}><boxGeometry args={[2.9,.12,.08]}/><meshStandardMaterial color="#e6d9cd"/></mesh>
    <Neon position={[0,1.08,-5.17]} size={[3.5,.09,.04]} color="#d45a37" intensity={1.8}/>
    {[[-1.35,.65,3.1],[1.35,.65,3.1],[-1.35,.65,-3.5],[1.35,.65,-3.5]].map((p,i)=><group key={i} position={p as [number,number,number]}>
      <mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.65,.65,.28,24]}/><meshStandardMaterial color="#111116" roughness={.96}/></mesh>
      <mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.32,.32,.3,20]}/><meshStandardMaterial color="#77777b" metalness={.8} roughness={.28}/></mesh>
    </group>)}
    <mesh position={[-1.3,3.32,-1]}><boxGeometry args={[.7,.16,1.4]}/><meshStandardMaterial color="#35313a" metalness={.6}/></mesh>
    <pointLight position={[0,2.4,5.7]} color="#d3d9ff" intensity={8} distance={10}/>
  </group>;
}
function Sedan() {
  return <group position={[-8,0,-1.5]} rotation={[0,.15,0]}>
    <mesh position={[0,.82,0]} castShadow><boxGeometry args={[3.6,.8,6.6]}/><meshStandardMaterial color="#171720" metalness={.72} roughness={.25}/></mesh>
    <mesh position={[0,1.35,-.3]} castShadow><boxGeometry args={[3.1,.9,3.4]}/><meshStandardMaterial color="#20202c" metalness={.58} roughness={.2}/></mesh>
    <mesh position={[0,1.37,1.43]} rotation={[.2,0,0]}><boxGeometry args={[2.7,.7,.08]}/><meshStandardMaterial color="#30313c" metalness={.6} roughness={.18}/></mesh>
    <mesh position={[0,1.37,-2.05]} rotation={[-.2,0,0]}><boxGeometry args={[2.7,.7,.08]}/><meshStandardMaterial color="#252530" metalness={.6} roughness={.18}/></mesh>
    {[-1.1,1.1].map(x=><group key={x}>{[-2,2].map(z=><group key={z} position={[x,.55,z]}><mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.52,.52,.28,24]}/><meshStandardMaterial color="#0b0b10"/></mesh><mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.28,.28,.3,20]}/><meshStandardMaterial color="#8c8b91" metalness={.85}/></mesh></group>)}</group>)}
    <Neon position={[-1.25,.78,3.34]} size={[.55,.16,.04]} color="#ff6a57" intensity={2.5}/>
    <Neon position={[1.25,.78,3.34]} size={[.55,.16,.04]} color="#ff6a57" intensity={2.5}/>
    <pointLight position={[0,.7,-3.7]} color="#fff0c4" intensity={7} distance={13}/>
  </group>;
}
function WaterTower() {
  return <group position={[18,0,-20]}>
    {[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,z],i)=><mesh key={i} position={[x*1.25,3,z*1.25]} rotation={[0,0,(x as number)*-.16]}><cylinderGeometry args={[.09,.15,6,8]}/><meshStandardMaterial color="#433442" metalness={.65} roughness={.45}/></mesh>)}
    <mesh position={[0,6.4,0]} castShadow><cylinderGeometry args={[2.1,1.9,2.8,20,1]}/><meshStandardMaterial color="#57414e" metalness={.4} roughness={.55}/></mesh>
    <mesh position={[0,7.85,0]}><cylinderGeometry args={[2.12,2.12,.13,20]}/><meshStandardMaterial color="#302632"/></mesh>
    <mesh position={[0,8.05,0]}><coneGeometry args={[2.15,.5,20]}/><meshStandardMaterial color="#332638"/></mesh>
    <mesh position={[0,6.4,2.02]}><boxGeometry args={[2.6,.75,.05]}/><meshStandardMaterial color="#2a1e2d"/></mesh>
    <Text position={[0,6.42,2.08]} fontSize={.28} color="#e5b4dc" anchorX="center" anchorY="middle" textAlign="center" lineHeight={.9}>Better{"\n"}Call{"\n"}Saul!</Text>
    <Neon position={[0,6.45,2.06]} size={[2.4,.045,.025]} color="#b15bca" intensity={1.1}/>
    <mesh position={[0,8.5,0]}><cylinderGeometry args={[.045,.045,1,8]}/><meshStandardMaterial color="#8a7b86" metalness={.8}/></mesh>
  </group>;
}
function Windmill() {
  const rotor=useRef<THREE.Group | null>(null);
  useFrame((_,d)=>{if(rotor.current)rotor.current.rotation.z-=d*.12;});
  return <group position={[4,0,-27]}>
    <mesh position={[0,5,0]}><cylinderGeometry args={[.12,.34,10,8]}/><meshStandardMaterial color="#28222f" metalness={.65} roughness={.5}/></mesh>
    <group ref={rotor} position={[0,9.5,.12]}>
      <mesh><cylinderGeometry args={[.35,.35,.4,12]}/><meshStandardMaterial color="#302b37" metalness={.7}/></mesh>
      {Array.from({length:12},(_,i)=><group key={i} rotation={[0,0,i*Math.PI/6]}><mesh position={[0,2.2,0]}><boxGeometry args={[.32,4.1,.09]}/><meshStandardMaterial color="#27232f" metalness={.5}/></mesh></group>)}
    </group>
    <mesh position={[0,9.5,-.4]} rotation={[0,0,Math.PI/2]}><boxGeometry args={[.3,3,.18]}/><meshStandardMaterial color="#28232f"/></mesh>
  </group>;
}
function UtilityPole({x,z}:{x:number;z:number}) {
  return <group position={[x,0,z]}>
    <mesh position={[0,5,0]}><cylinderGeometry args={[.12,.19,10,8]}/><meshStandardMaterial color="#3b2d30" roughness={.9}/></mesh>
    <mesh position={[0,9.4,0]}><boxGeometry args={[3,.17,.18]}/><meshStandardMaterial color="#382b30"/></mesh>
    {[-1.1,0,1.1].map(v=><mesh key={v} position={[v,9.75,0]}><cylinderGeometry args={[.08,.08,.55,8]}/><meshStandardMaterial color="#25232d"/></mesh>)}
    <pointLight position={[1.8,7.6,.4]} color="#ffae56" intensity={14} distance={13}/>
    <mesh position={[1.8,7.8,.4]}><sphereGeometry args={[.19,12,10]}/><meshBasicMaterial color="#ffb45c"/></mesh>
  </group>;
}
function Hills() {
  const shapes=useMemo(()=>Array.from({length:18},(_,i)=>({x:(i-9)*9,h:8+(i*13)%10,z:-42-(i%3)*5})),[]);
  return <group>{shapes.map((p,i)=><mesh key={i} position={[p.x,p.h/2-1,p.z]} rotation={[0,(i%2)*.3,0]}><coneGeometry args={[8,p.h,6]}/><meshStandardMaterial color={i%2?"#21192e":"#30203a"} flatShading roughness={1}/></mesh>)}</group>;
}
function CloudBank() {
  const clouds=[[-23,13,-37,1],[-17,16,-42,1.2],[-10,14,-48,1.5],[20,12,-43,1.2],[26,15,-38,1.4],[2,18,-55,1.7]] as const;
  return <group>{clouds.map(([x,y,z,s],i)=><group key={i} position={[x,y,z]} scale={s}>{Array.from({length:6},(_,j)=><mesh key={j} position={[(j-2.5)*1.5,Math.sin(j*1.7)*.7,(j%2)*.7]} scale={[1.8,1.1,1.4]}><sphereGeometry args={[1,20,14]}/><meshBasicMaterial color={i%2?"#59265f":"#743078"} transparent opacity={.22} depthWrite={false}/></mesh>)}</group>)}</group>;
}
function Moon() {
  return <group position={[11,15,-46]}>
    <mesh><sphereGeometry args={[3.1,64,48]}/><meshStandardMaterial color="#f7b7d4" emissive="#ef86ba" emissiveIntensity={.6} roughness={1}/></mesh>
    <mesh scale={1.12}><sphereGeometry args={[3.1,32,24]}/><meshBasicMaterial color="#e86db8" transparent opacity={.09} side={THREE.BackSide}/></mesh>
    <pointLight color="#d68cda" intensity={110} distance={85} decay={2}/>
  </group>;
}
function WetRoad() {
  const puddles=useMemo(()=>Array.from({length:85},(_,i)=>({x:((i*37)%300)/10-15,z:((i*71)%800)/10-37,w:.35+((i*13)%20)/10,h:.18+((i*17)%8)/10,rot:(i%7)*.23})),[]);
  return <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.12,-12]} receiveShadow><planeGeometry args={[54,105]}/><meshStandardMaterial color="#17131e" roughness={.2} metalness={.5}/></mesh>
    {puddles.map((p,i)=><mesh key={i} position={[p.x,-.105,p.z]} rotation={[-Math.PI/2,0,p.rot]}><circleGeometry args={[1,24]}/><meshPhysicalMaterial color={i%3?"#32213d":"#68405f"} roughness={.12} metalness={.7} clearcoat={.9} transparent opacity={.42}/></mesh>)}
    {[-19,-10,0,11,20].map((x,i)=><mesh key={i} position={[x,-.105,-10]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[.035,75]}/><meshBasicMaterial color={i%2?"#b33bdf":"#ff8b57"} transparent opacity={.3}/></mesh>)}
  </group>;
}
function Shrubs() {
  const items=useMemo(()=>Array.from({length:90},(_,i)=>({x:((i*29)%480)/10-24,z:((i*47)%850)/10-42,s:.45+((i*7)%10)/10})),[]);
  return <group>{items.map((p,i)=><group key={i} position={[p.x,-.1,p.z]} scale={p.s}>
    {Array.from({length:5},(_,j)=><mesh key={j} position={[(j-2)*.22,.22+(j%2)*.12,(j%3)*.1]} rotation={[0,0,(j-2)*-.2]}><coneGeometry args={[.18,.7,5]}/><meshStandardMaterial color={j%2?"#403343":"#56404b"} roughness={1}/></mesh>)}
  </group>)}</group>;
}
function HeroCharacter({root}:{root:RefObject<THREE.Group | null>}) {
  const leftArm=useRef<THREE.Group | null>(null),rightArm=useRef<THREE.Group | null>(null),leftLeg=useRef<THREE.Group | null>(null),rightLeg=useRef<THREE.Group | null>(null);
  useFrame((s)=>{
    const t=s.clock.elapsedTime;
    const walking=(window as any).__yaWalking===true;
    const swing=walking?Math.sin(t*9)*.42:Math.sin(t*1.7)*.025;
    if(leftArm.current)leftArm.current.rotation.x=swing;
    if(rightArm.current)rightArm.current.rotation.x=-swing;
    if(leftLeg.current)leftLeg.current.rotation.x=-swing*.8;
    if(rightLeg.current)rightLeg.current.rotation.x=swing*.8;
  });
  return <group ref={root} position={[0,0,5]}>
    <group position={[0,0,0]}>
      <mesh position={[0,1.75,0]} castShadow><capsuleGeometry args={[.48,.95,8,16]}/><meshStandardMaterial color="#17141d" roughness={.92}/></mesh>
      <mesh position={[0,1.7,.24]}><boxGeometry args={[.72,.82,.16]}/><meshStandardMaterial color="#542b32" roughness={.95}/></mesh>
      <mesh position={[0,2.72,0]} castShadow><sphereGeometry args={[.37,32,24]}/><meshStandardMaterial color="#b77e69" roughness={.86}/></mesh>
      <mesh position={[0,2.95,-.01]}><sphereGeometry args={[.385,24,16,0,Math.PI*2,0,Math.PI*.48]}/><meshStandardMaterial color="#111018" roughness={1}/></mesh>
      <mesh position={[0,3.12,0]} rotation={[0,0,-.05]}><cylinderGeometry args={[.39,.4,.12,24]}/><meshStandardMaterial color="#111018"/></mesh>
      <mesh position={[0,2.78,.34]}><boxGeometry args={[.28,.055,.05]}/><meshStandardMaterial color="#171018"/></mesh>
      <group ref={leftArm} position={[-.55,2.2,0]}><mesh position={[0,-.48,0]} rotation={[0,0,-.1]} castShadow><capsuleGeometry args={[.17,.82,6,10]}/><meshStandardMaterial color="#17141d"/></mesh><mesh position={[0,-.98,.02]}><sphereGeometry args={[.16,12,10]}/><meshStandardMaterial color="#b77e69"/></mesh></group>
      <group ref={rightArm} position={[.55,2.2,0]}><mesh position={[0,-.48,0]} rotation={[0,0,.1]} castShadow><capsuleGeometry args={[.17,.82,6,10]}/><meshStandardMaterial color="#17141d"/></mesh><mesh position={[0,-.98,.02]}><sphereGeometry args={[.16,12,10]}/><meshStandardMaterial color="#b77e69"/></mesh></group>
      <group ref={leftLeg} position={[-.25,1.05,0]}><mesh position={[0,-.55,0]} castShadow><capsuleGeometry args={[.2,.95,6,10]}/><meshStandardMaterial color="#17151d" roughness={1}/></mesh><mesh position={[0,-1.1,.18]} castShadow><boxGeometry args={[.42,.22,.68]}/><meshStandardMaterial color="#b1a3a0" roughness={.8}/></mesh></group>
      <group ref={rightLeg} position={[.25,1.05,0]}><mesh position={[0,-.55,0]} castShadow><capsuleGeometry args={[.2,.95,6,10]}/><meshStandardMaterial color="#17151d" roughness={1}/></mesh><mesh position={[0,-1.1,.18]} castShadow><boxGeometry args={[.42,.22,.68]}/><meshStandardMaterial color="#b1a3a0" roughness={.8}/></mesh></group>
    </group>
  </group>;
}
function Character({onMove}:{onMove:(v:boolean)=>void}) {
  const root=useRef<THREE.Group | null>(null);
  const keys=useRef<Record<string,boolean>>({});
  const pointer=useRef({x:0,y:0,drag:false});
  const [moving,setMoving]=useState(false);
  useEffect(()=>{
    const down=(e:KeyboardEvent)=>{keys.current[e.key.toLowerCase()]=true;};
    const up=(e:KeyboardEvent)=>{keys.current[e.key.toLowerCase()]=false;};
    const move=(e:MouseEvent)=>{if(pointer.current.drag){pointer.current.x+=e.movementX;pointer.current.y=THREE.MathUtils.clamp(pointer.current.y+e.movementY,-220,220);}};
    const pd=()=>{pointer.current.drag=true;}; const pu=()=>{pointer.current.drag=false;};
    const wheel=(e:WheelEvent)=>{(window as any).__yaZoom=THREE.MathUtils.clamp(((window as any).__yaZoom??0)+e.deltaY*.002,-1.5,3);};
    window.addEventListener("keydown",down);window.addEventListener("keyup",up);window.addEventListener("mousemove",move);window.addEventListener("mousedown",pd);window.addEventListener("mouseup",pu);window.addEventListener("wheel",wheel,{passive:true});
    return()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);window.removeEventListener("mousemove",move);window.removeEventListener("mousedown",pd);window.removeEventListener("mouseup",pu);window.removeEventListener("wheel",wheel);};
  },[]);
  useFrame((state,delta)=>{
    if(!root.current)return;
    const k=keys.current,dx=Number(!!(k.d||k.arrowright))-Number(!!(k.a||k.arrowleft)),dz=Number(!!(k.s||k.arrowdown))-Number(!!(k.w||k.arrowup));
    const active=!!(dx||dz);const dir=new THREE.Vector3(dx,0,dz).normalize();
    if(active){root.current.position.addScaledVector(dir,Math.min(delta,.04)*6);root.current.position.x=THREE.MathUtils.clamp(root.current.position.x,-19,19);root.current.position.z=THREE.MathUtils.clamp(root.current.position.z,-30,13);root.current.rotation.y=Math.atan2(dir.x,dir.z);}
    root.current.position.y=active?Math.abs(Math.sin(state.clock.elapsedTime*9))*.055:0;
    (window as any).__yaWalking=active;
    if(active!==moving){setMoving(active);onMove(active);}
    const yaw=pointer.current.x*.0015,zoom=(window as any).__yaZoom??0;
    const target=new THREE.Vector3(root.current.position.x+Math.sin(yaw)*2.5,4.6+pointer.current.y*.004,root.current.position.z+10+zoom);
    state.camera.position.lerp(target,1-Math.exp(-delta*3.1));
    state.camera.lookAt(root.current.position.x+Math.sin(yaw)*-1.3,1.5,root.current.position.z-3);
  });
  return <HeroCharacter root={root}/>;
}
function Scene({onMove}:{onMove:(v:boolean)=>void}) {
  return <>
    <color attach="background" args={["#160c20"]}/>
    <fog attach="fog" args={["#25132e",38,105]}/>
    <ambientLight intensity={.48} color="#b59acb"/>
    <hemisphereLight args={["#b9a2d5","#241822",1.15]}/>
    <directionalLight position={[-12,20,12]} intensity={2.3} color="#ffc18e" castShadow shadow-mapSize={[2048,2048]} shadow-camera-left={-35} shadow-camera-right={35} shadow-camera-top={35} shadow-camera-bottom={-35}/>
    <pointLight position={[-8,7,-10]} color="#b83dff" intensity={42} distance={32}/>
    <pointLight position={[11,6,-13]} color="#d24eff" intensity={32} distance={28}/>
    <pointLight position={[0,3,7]} color="#ff8d4e" intensity={16} distance={22}/>
    <Stars radius={120} depth={70} count={900} factor={4} saturation={.45} fade speed={.12}/>
    <CloudBank/><Moon/><Hills/><Building/><GasPumps/><RV/><Sedan/><WaterTower/><Windmill/>
    <UtilityPole x={-2} z={-28}/><UtilityPole x={-3} z={-8}/>
    <WetRoad/><Shrubs/><Character onMove={onMove}/>
  </>;
}
export default function App() {
  const [moving,setMoving]=useState(false);
  const [panel,setPanel]=useState<"home"|"about"|"projects"|"skills"|"contact">("home");
  return <main className="world-app">
    <Canvas className="world-canvas" shadows dpr={[1,2]} camera={{position:[0,5,15],fov:48,near:.1,far:220}} gl={{antialias:true,powerPreference:"high-performance",alpha:false}} onCreated={({gl,camera})=>{gl.setPixelRatio(Math.min(window.devicePixelRatio,2));gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;camera.lookAt(0,1,-8);}}>
      <Scene onMove={setMoving}/>
    </Canvas>
    <header className="world-header"><a className="world-logo" href="#home">Y.A<span>.</span></a><nav>{(["home","about","projects","skills","contact"] as const).map(item=><button key={item} className={panel===item?"active":""} onClick={()=>setPanel(item)}>{item}</button>)}</nav></header>
    <section className="world-copy">
      <span className="world-kicker">HEY, I'M</span><h1>{panel==="home"?"Younes":panel==="about"?"About me":panel==="projects"?"Selected work":panel==="skills"?"What I use":"Let's talk"} <em>{panel==="home"?"Azadi":""}</em></h1>
      <p className="world-role">Developer <b>/</b> Trader <b>/</b> Dreamer</p>
      <p className="world-description">{panel==="home"?"Building cool shit, breaking boundaries, and exploring the unknown.":panel==="about"?"I build software, explore web security, and turn ideas into practical tools.":panel==="projects"?"TradeLog · Portfolio · Security tooling":panel==="skills"?"Web security · Rust · Go · Python · TypeScript · Linux":"Have an interesting idea? Let's make it real."}</p>
      <button className="world-cta" onClick={()=>setPanel(panel==="home"?"projects":"home")}>{panel==="home"?"EXPLORE MY WORLD":"BACK TO HOME"} <span>→</span></button>
    </section>
    <div className="world-controls"><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> MOVE</span><span className="mouse-hint">🖱 DRAG TO LOOK</span><span className="movement-state">{moving?"WALKING":"IDLE"}</span></div>
    <div className="world-scroll">SCROLL TO EXPLORE <i/></div><div className="world-vignette"/>
  </main>;
}
