import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Stars, useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import "./world.css";

const A={
 station:"https://tevy.dev/models/fuel-station/v2/lod0.glb",
 car:"https://tevy.dev/models/family-sedan/v1/lod0.glb",
 rv:"https://tevy.dev/models/travel-trailer/v1/lod0.glb",
 tower:"https://tevy.dev/models/roof-water-tower/v2/lod0.glb",
 mill:"https://tevy.dev/models/windmill/v2/lod0.glb",
 person:"https://tevy.dev/models/casual-walker/v1/lod0.glb"
};
function Model({url,position,rotation=[0,0,0],scale=1}:{url:string;position:[number,number,number];rotation?:[number,number,number];scale?:number}){
 const {scene}=useGLTF(url); return <primitive object={scene} position={position} rotation={rotation} scale={scale}/>;
}
function Person({walking,hero}:{walking:boolean;hero:React.RefObject<THREE.Vector3>}){
 const ref=useRef<THREE.Group>(null); const {scene,animations}=useGLTF(A.person); const {actions}=useAnimations(animations,ref);\n useFrame(()=>{if(ref.current)ref.current.position.copy(hero.current)});
 useEffect(()=>{const names=walking?["walk","Walk"]:["idle","Idle"];const action=names.map(n=>actions[n]).find(Boolean)||Object.values(actions)[0];Object.values(actions).forEach(a=>a?.fadeOut(.15));action?.reset().fadeIn(.2).play();return()=>{action?.fadeOut(.15)}},[actions,walking]);
 return <group ref={ref} position={[0,0,4]} rotation={[0,Math.PI,0]}><primitive object={scene}/></group>;
}
function Ground(){
 const tex=useMemo(()=>{const c=document.createElement("canvas");c.width=512;c.height=512;const x=c.getContext("2d")!;x.fillStyle="#17131d";x.fillRect(0,0,512,512);let s=42;const r=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};for(let i=0;i<18000;i++){const n=35+Math.floor(r()*55);x.fillStyle="rgba("+n+","+(n-4)+","+(n+8)+","+r()*.18+")";x.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,5);return t},[]);
 const puddles=useMemo(()=>Array.from({length:48},(_,i)=>({x:(i*73%460)/10-23,z:(i*47%440)/10-1,sx:.5+i%4*.25,sz:.3+i%3*.2})),[]);
 return <group><mesh rotation={[-Math.PI/2,0,0]} position={[0,-.12,-6]} receiveShadow><planeGeometry args={[58,92]}/><meshStandardMaterial map={tex} color="#8b8295" roughness={.16} metalness={.68}/></mesh>{puddles.map((p,i)=><mesh key={i} position={[p.x,-.105,p.z]} rotation={[-Math.PI/2,0,i*.17]} scale={[p.sx,p.sz,1]}><circleGeometry args={[1,40]}/><meshPhysicalMaterial color={i%2?"#623d77":"#a14db7"} roughness={.06} metalness={.86} clearcoat={1} transparent opacity={.45}/></mesh>)}</group>;
}
function Backdrop(){
 const peaks=[[-30,8,-39],[-20,11,-42],[-9,7,-38],[3,12,-46],[16,8,-40],[29,12,-39]];
 return <group>{peaks.map(([x,h,z],i)=><mesh key={i} position={[x,h/2-1,z]}><coneGeometry args={[10,h,7]}/><meshStandardMaterial color={i%2?"#21142d":"#302039"} flatShading roughness={1}/></mesh>)}<group position={[13,17,-49]}><mesh><sphereGeometry args={[4,64,64]}/><meshStandardMaterial color="#f4b4d8" emissive="#d95ba8" emissiveIntensity={.5}/></mesh><pointLight color="#d48be8" intensity={180} distance={95}/></group></group>;
}
function Scene({walking,hero}:{walking:boolean;hero:React.RefObject<THREE.Vector3>}){
 return <><color attach="background" args={["#160d20"]}/><fog attach="fog" args={["#24132e",34,105]}/><ambientLight intensity={.35} color="#ad8ebd"/><hemisphereLight args={["#b9a2d5","#241822",1.2]}/><directionalLight position={[-16,22,12]} intensity={2.8} color="#ffc6a0" castShadow shadow-mapSize={[4096,4096]}/><pointLight position={[-13,6,-8]} color="#bd42ff" intensity={90} distance={36}/><pointLight position={[9,5,-11]} color="#d94cff" intensity={70} distance={34}/><pointLight position={[0,3,7]} color="#ff9a61" intensity={26} distance={24}/><Stars radius={150} depth={90} count={2400} factor={5} saturation={.55} fade/><Environment preset="night"/><Backdrop/><Ground/><Suspense fallback={null}><Model url={A.station} position={[-13,0,-13]} rotation={[0,Math.PI/2,0]} scale={1.1}/><Model url={A.car} position={[-8,0,-1.7]} rotation={[0,Math.PI,0]} scale={1.1}/><Model url={A.rv} position={[12,0,-13]} rotation={[0,-Math.PI/2,0]} scale={1.15}/><Model url={A.tower} position={[21,0,-22]} scale={1.3}/><Model url={A.mill} position={[2,0,-32]} scale={.72}/><Person walking={walking} hero={hero}/></Suspense></>;
}
function Camera({keys,look,zoom,setWalking,hero}:{keys:React.RefObject<Record<string,boolean>>;look:React.RefObject<{x:number;y:number}>;zoom:React.RefObject<number>;setWalking:(v:boolean)=>void}){
 const hero=useRef(new THREE.Vector3(0,0,4)),cam=useRef(new THREE.Vector3(0,7,23));
 useFrame((s,d)=>{const k=keys.current,dx=Number(!!(k.d||k.arrowright))-Number(!!(k.a||k.arrowleft)),dz=Number(!!(k.s||k.arrowdown))-Number(!!(k.w||k.arrowup)),walk=!!(dx||dz);setWalking(walk);if(walk){hero.current.x=THREE.MathUtils.clamp(hero.current.x+dx*d*4,-19,19);hero.current.z=THREE.MathUtils.clamp(hero.current.z+dz*d*4,-2,14)}const yaw=look.current.x*.0014;cam.current.lerp(new THREE.Vector3(hero.current.x+Math.sin(yaw)*2,6.8+look.current.y*.004,hero.current.z+19+zoom.current),1-Math.exp(-d*2.7));s.camera.position.copy(cam.current);s.camera.lookAt(hero.current.x,2.4,-9)});
 return null;
}
function World(){
 const [walking,setWalking]=useState(false),keys=useRef<Record<string,boolean>>({}),look=useRef({x:0,y:0}),zoom=useRef(0),hero=useRef(new THREE.Vector3(0,0,4));
 useEffect(()=>{const kd=(e:KeyboardEvent)=>keys.current[e.key.toLowerCase()]=true,ku=(e:KeyboardEvent)=>keys.current[e.key.toLowerCase()]=false;const md=()=>{(window as any).__drag=true},mu=()=>{(window as any).__drag=false},mm=(e:MouseEvent)=>{if((window as any).__drag){look.current.x+=e.movementX;look.current.y=THREE.MathUtils.clamp(look.current.y+e.movementY,-140,140)}},wh=(e:WheelEvent)=>zoom.current=THREE.MathUtils.clamp(zoom.current+e.deltaY*.004,-4,8);window.addEventListener("keydown",kd);window.addEventListener("keyup",ku);window.addEventListener("mousedown",md);window.addEventListener("mouseup",mu);window.addEventListener("mousemove",mm);window.addEventListener("wheel",wh,{passive:true});return()=>{window.removeEventListener("keydown",kd);window.removeEventListener("keyup",ku);window.removeEventListener("mousedown",md);window.removeEventListener("mouseup",mu);window.removeEventListener("mousemove",mm);window.removeEventListener("wheel",wh)}},[]);
 return <Canvas shadows dpr={[1,2]} camera={{position:[0,7,23],fov:48,near:.1,far:240}} gl={{antialias:true,powerPreference:"high-performance",toneMapping:THREE.ACESFilmicToneMapping,toneMappingExposure:1.2}}><Scene walking={walking} hero={hero}/><Camera keys={keys} look={look} zoom={zoom} setWalking={setWalking} hero={hero}/></Canvas>;
}
export default function App(){
 const [panel,setPanel]=useState("home");
 const copy:Record<string,string>={home:"Building cool shit, breaking boundaries, and exploring the unknown.",about:"I build software, explore web security, and turn ideas into practical tools.",projects:"TradeLog · Portfolio · Security tooling",skills:"Web security · Rust · Go · Python · TypeScript · Linux",contact:"Have an interesting idea? Let's make it real."};
 return <main className="world-app"><World/><div className="world-vignette"/><header className="world-header"><a className="world-logo" href="#home">Y.A<span>.</span></a><nav>{["home","about","projects","skills","contact"].map(v=><button key={v} className={panel===v?"active":""} onClick={()=>setPanel(v)}>{v}</button>)}</nav></header><section className="world-copy"><span className="world-kicker">HEY, I'M</span><h1>{panel==="home"?"Younes":panel==="about"?"About me":panel==="projects"?"Selected work":panel==="skills"?"What I use":"Let's talk"} <em>{panel==="home"?"Azadi":""}</em></h1><p className="world-role">Developer <b>/</b> Trader <b>/</b> Dreamer</p><p className="world-description">{copy[panel]}</p><button className="world-cta" onClick={()=>setPanel(panel==="home"?"projects":"home")}>{panel==="home"?"EXPLORE MY WORLD":"BACK TO HOME"} <span>→</span></button></section><div className="world-controls"><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> MOVE</span><span>DRAG TO LOOK</span><span>SCROLL TO ZOOM</span></div><div className="world-scroll">A WORLD IN PROGRESS <i/></div></main>;
}