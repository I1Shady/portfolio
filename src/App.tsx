import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, RoundedBox, Sparkles, useGLTF } from "@react-three/drei";
import { clone as cloneSkeleton } from "three/addons/utils/SkeletonUtils.js";
import * as THREE from "three";
import "./world.css";

const V = THREE.MathUtils;
const JESSE_MODEL_URL = new URL("../GLB/jesse_pinkman_rugged_in_plaid.glb", import.meta.url).href;
const BENCH_MODEL_URL = new URL("../GLB/better_call_saul_bench.glb", import.meta.url).href;
const ASPHALT_MODEL_URL = new URL("../GLB/asphalt_wet_flat_-_pbr_seamless.glb", import.meta.url).href;
const FLEETWOOD_MODEL_URL = new URL("../GLB/fleetwood_bounder_-_breaking_bad.glb", import.meta.url).href;
const FOLIAGE_MODEL_URL = new URL("../GLB/overgrown_train_station_foliage_-_grass_clump_1.glb", import.meta.url).href;
const BUSH_MODEL_URL = new URL("../GLB/real_bush.glb", import.meta.url).href;
const MOON_MODEL_URL = new URL("../GLB/moon.glb", import.meta.url).href;
const ROCK_MODEL_URL = new URL("../GLB/rock.glb", import.meta.url).href;
type V3 = [number, number, number];

function Neon({position, size=[4,.5,.08], color="#ff55d6", label="DESERT FUEL"}:{position:V3;size?:V3;color?:string;label?:string}) {
  const sign=useMemo(()=>{
    const canvas=document.createElement("canvas");canvas.width=1024;canvas.height=160;
    const ctx=canvas.getContext("2d")!;ctx.clearRect(0,0,1024,160);
    ctx.font="800 94px Manrope, Arial";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.shadowColor=color;ctx.shadowBlur=22;ctx.fillStyle="#fff0fa";ctx.fillText(label,512,82);
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;return texture;
  },[color,label]);
  return <group position={position}>
    <mesh><boxGeometry args={size}/><meshStandardMaterial color="#241225" metalness={.5} roughness={.35}/></mesh>
    <mesh position={[0,0,size[2]*.58]}><planeGeometry args={[size[0]-.18,size[1]-.12]}/><meshBasicMaterial map={sign} transparent toneMapped={false}/></mesh>
    <pointLight position={[0,0,.45]} color={color} intensity={3.5} distance={9}/>
  </group>;
}

function MoonModel() {
  const { scene } = useGLTF(MOON_MODEL_URL);
  const model = useMemo(() => {
    const clone = cloneSkeleton(scene) as THREE.Group;
    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 10.4 / Math.max(size.x, size.y, size.z, .001);
    clone.scale.setScalar(scale);
    clone.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    return clone;
  }, [scene]);
  return <group position={[18,25,-105]}><primitive object={model}/><pointLight color="#df8bc8" intensity={90} distance={180}/></group>;
}

function Sky() {
  const texture=useMemo(()=>{
    const c=document.createElement("canvas");c.width=2;c.height=512;
    const ctx=c.getContext("2d")!;
    const g=ctx.createLinearGradient(0,0,0,512);
    g.addColorStop(0,"#090b1c");g.addColorStop(.34,"#251536");g.addColorStop(.62,"#71305f");g.addColorStop(.82,"#d16b88");g.addColorStop(1,"#eaa17f");
    ctx.fillStyle=g;ctx.fillRect(0,0,2,512);
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
  },[]);
  const stars=useMemo(()=>{
    const positions=new Float32Array(900*3);
    let seed=381;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
    for(let i=0;i<900;i++){const a=rand()*Math.PI*2,e=rand()*1.1+.08,r=180;positions[i*3]=Math.cos(a)*Math.cos(e)*r;positions[i*3+1]=Math.sin(e)*r+12;positions[i*3+2]=Math.sin(a)*Math.cos(e)*r;}
    return positions;
  },[]);
  return <group>
    <mesh scale={[-1,1,1]}><sphereGeometry args={[190,48,32]}/><meshBasicMaterial map={texture} side={THREE.BackSide} depthWrite={false}/></mesh>
    <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[stars,3]}/></bufferGeometry><pointsMaterial color="#fff0fa" size={.42} sizeAttenuation transparent opacity={.8}/></points>
    <MoonModel/>
    <Sparkles count={85} scale={[100,35,100]} size={2.2} speed={.12} opacity={.5} color="#f4c6ff"/>
  </group>;
}

function MountainRange() {
  const ranges=useMemo(()=>Array.from({length:3},(_,layer)=>{
    const arr:THREE.BufferGeometry[]=[];
    for(let k=0;k<8;k++){
      const width=24+((k*13+layer*7)%18),height=10+((k*9+layer*5)%14);
      const x=-100+k*29+(layer*7),z=-76-layer*18;
      const shape=new THREE.Shape();shape.moveTo(-width/2,0);
      const points=9;
      for(let i=1;i<points;i++){
        const px=-width/2+width*i/points;
        const peak=Math.sin(i*2.7+k*1.4)*.5+.5;
        shape.lineTo(px,2+peak*height);
      }
      shape.lineTo(width/2,0);shape.closePath();
      const geo=new THREE.ShapeGeometry(shape,2);
      geo.translate(x, -1, z);
      arr.push(geo);
    }
    return arr;
  }),[]);
  return <group>{ranges.map((layer,i)=>layer.map((geo,j)=><mesh key={i+"-"+j} geometry={geo} position={[0,0,0]}><meshStandardMaterial color={i===0?"#24162f":i===1?"#30203c":"#3d2947"} roughness={1} side={THREE.DoubleSide}/></mesh>))}</group>;
}

function Terrain() {
  const geometry=useMemo(()=>{
    const g=new THREE.PlaneGeometry(220,190,120,100);
    const p=g.attributes.position as THREE.BufferAttribute;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getY(i);
      const dunes=Math.sin(x*.035+Math.cos(z*.025)*2)*1.8+Math.cos(z*.055+x*.018)*1.2;
      const ridges=Math.max(0,Math.sin((x+z*.3)*.018))*2.2;
      p.setZ(i,dunes+ridges);
    }
    g.rotateX(-Math.PI/2);g.computeVertexNormals();return g;
  },[]);
  return <mesh geometry={geometry} position={[0,-.35,-42]} receiveShadow><meshStandardMaterial color="#59404d" roughness={.96}/></mesh>;
}

function Asphalt() {
  const { scene: asphaltScene } = useGLTF(ASPHALT_MODEL_URL);
  const asphaltMaterial = useMemo(() => {
    let sourceMaterial: THREE.Material | undefined;
    asphaltScene.traverse((object) => {
      if (!sourceMaterial && (object as THREE.Mesh).isMesh) {
        const mesh = object as THREE.Mesh;
        sourceMaterial = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
      }
    });
    const material = sourceMaterial?.clone() ?? new THREE.MeshStandardMaterial({ color: "#292832", roughness: .28, metalness: .45 });
    if (material instanceof THREE.MeshStandardMaterial) {
      material.color.set("#aaa4b2");
      material.roughness = .28;
      material.metalness = .42;
      for (const texture of [material.map, material.normalMap, material.roughnessMap, material.metalnessMap]) {
        if (texture) {
          texture.wrapS = THREE.RepeatWrapping;
          texture.wrapT = THREE.RepeatWrapping;
          texture.repeat.set(2, 7);
          texture.needsUpdate = true;
        }
      }
    }
    return material;
  }, [asphaltScene]);
  const puddles=useMemo(()=>Array.from({length:38},(_,i)=>({x:(i*83%430)/10-21.5,z:(i*59%940)/10-47,sx:.7+(i*7%22)/10,sz:.3+(i*11%13)/10,rot:i*.37})),[]);
  return <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.06,-29]} receiveShadow>
      <planeGeometry args={[48,116]}/>
      <primitive object={asphaltMaterial} attach="material"/>
    </mesh>
    {puddles.map((p,i)=><mesh key={i} position={[p.x,-.045,p.z]} rotation={[-Math.PI/2,0,p.rot]} scale={[p.sx,p.sz,1]}><circleGeometry args={[1,48]}/><meshPhysicalMaterial color={i%3===0?"#ad69a6":"#67506f"} roughness={.09} metalness={.72} clearcoat={1} clearcoatRoughness={.04} transparent opacity={.5}/></mesh>)}
    {[-5.7,5.7].map(x=><mesh key={x} position={[x,-.035,-30]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[.13,112]}/><meshBasicMaterial color="#d7a4be" transparent opacity={.24}/></mesh>)}
    {Array.from({length:13},(_,i)=><mesh key={"dash"+i} position={[0,-.025,20-i*8]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[.12,3.2]}/><meshBasicMaterial color="#d9c2ad" transparent opacity={.24}/></mesh>)}
  </group>;
}

function Building() {
  const windows=[-4.8,-2.4,0,2.4,4.8];
  return <group position={[-14,0,-11]}>
    <mesh position={[0,.22,0]} receiveShadow><boxGeometry args={[15,.45,8]}/><meshStandardMaterial color="#4c3b3d" roughness={.86}/></mesh>
    <mesh position={[0,2.15,-.15]} castShadow receiveShadow><boxGeometry args={[14.4,3.7,7.5]}/><meshStandardMaterial color="#4a3a3b" roughness={.9}/></mesh>
    <mesh position={[0,4.12,-.15]} castShadow><boxGeometry args={[15.4,.28,8.2]}/><meshStandardMaterial color="#25212d" metalness={.35} roughness={.55}/></mesh>
    <mesh position={[0,4.28,-.15]}><boxGeometry args={[15.7,.1,8.35]}/><meshStandardMaterial color="#d17b9c" emissive="#a43f7b" emissiveIntensity={.45}/></mesh>
    {windows.map((x,i)=><group key={x} position={[x,2.25,3.63]}>
      <mesh><boxGeometry args={[2.05,2.05,.12]}/><meshStandardMaterial color="#17131e" metalness={.35} roughness={.3}/></mesh>
      <mesh position={[0,0,.075]}><boxGeometry args={[1.8,1.8,.025]}/><meshStandardMaterial color={i===2?"#8b4e56":"#d58a70"} emissive={i===2?"#b65b7c":"#e58b58"} emissiveIntensity={i===2?.22:.4} roughness={.28}/></mesh>
      <mesh position={[0,0,.1]}><boxGeometry args={[.045,1.82,.03]}/><meshStandardMaterial color="#2a2029"/></mesh>
      <mesh position={[0,-.95,.1]}><boxGeometry args={[2,.1,.18]}/><meshStandardMaterial color="#30212a"/></mesh>
    </group>)}
    <mesh position={[0,3.35,4.25]} castShadow><boxGeometry args={[15.8,.22,1.25]}/><meshStandardMaterial color="#24202b" metalness={.3}/></mesh>
    {[-6.9,-2.3,2.3,6.9].map(x=><group key={x} position={[x,2.15,4.2]}><mesh castShadow><cylinderGeometry args={[.09,.12,3.7,12]}/><meshStandardMaterial color="#29222d" metalness={.5}/></mesh><mesh position={[0,1.72,.05]}><boxGeometry args={[.18,.12,.25]}/><meshStandardMaterial color="#d8a1b6" emissive="#df70b4" emissiveIntensity={.5}/></mesh></group>)}
    <mesh position={[0,4.65,4.15]}><boxGeometry args={[5.7,.85,.25]}/><meshStandardMaterial color="#1c1524" metalness={.3}/></mesh>
    <Neon position={[0,4.66,4.3]} size={[5.3,.57,.06]} color="#ff62d1" label="DESERT FUEL"/>
    <mesh position={[0,.55,4.25]}><boxGeometry args={[2.05,2.4,.22]}/><meshStandardMaterial color="#241c27" roughness={.4}/></mesh>
    <mesh position={[0,.58,4.39]}><boxGeometry args={[1.7,2.05,.035]}/><meshStandardMaterial color="#a85d68" emissive="#db795f" emissiveIntensity={.4}/></mesh>
    <mesh position={[0,.55,4.42]}><boxGeometry args={[.07,2.05,.04]}/><meshStandardMaterial color="#2a202b"/></mesh>
    <mesh position={[0,.08,4.5]}><boxGeometry args={[2.4,.14,.6]}/><meshStandardMaterial color="#30202c"/></mesh>
    <mesh position={[-5.8,1.8,4.1]}><boxGeometry args={[1.1,1.7,.22]}/><meshStandardMaterial color="#191722" metalness={.4}/></mesh>
    <mesh position={[5.8,1.8,4.1]}><boxGeometry args={[1.1,1.7,.22]}/><meshStandardMaterial color="#191722" metalness={.4}/></mesh>
    <pointLight position={[0,3.2,5.3]} color="#ffb16d" intensity={14} distance={16}/>
    <pointLight position={[-6,2.5,5]} color="#ec58cb" intensity={10} distance={10}/>
  </group>;
}

function Pump({position}:{position:V3}) {
  return <group position={position}>
    <mesh position={[0,.85,0]} castShadow><boxGeometry args={[.9,1.65,.62]}/><meshStandardMaterial color="#d8d1c9" metalness={.18} roughness={.38}/></mesh>
    <mesh position={[0,1.27,.32]}><boxGeometry args={[.66,.44,.035]}/><meshStandardMaterial color="#20242c" emissive="#4b9d91" emissiveIntensity={.55}/></mesh>
    <mesh position={[0,.8,.33]}><boxGeometry args={[.58,.22,.035]}/><meshStandardMaterial color="#a83c5e" emissive="#e13b78" emissiveIntensity={.35}/></mesh>
    <mesh position={[.53,.82,.02]}><boxGeometry args={[.1,1.1,.1]}/><meshStandardMaterial color="#25232a" metalness={.7}/></mesh>
    <mesh position={[.54,.48,.12]} rotation={[0,0,-.4]}><cylinderGeometry args={[.045,.045,.58,10]}/><meshStandardMaterial color="#171821" metalness={.7}/></mesh>
    <mesh position={[.25,.04,0]}><boxGeometry args={[1.15,.12,.85]}/><meshStandardMaterial color="#29252d"/></mesh>
    <pointLight position={[0,1.8,.7]} color="#e65db6" intensity={1.4} distance={4}/>
  </group>;
}

function RV() {
  const { scene } = useGLTF(FLEETWOOD_MODEL_URL);
  const model = useMemo(() => {
    const clone = cloneSkeleton(scene) as THREE.Group;
    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const horizontalLength = Math.max(size.x, size.z, .001);
    const scale = 8.6 / horizontalLength;
    clone.scale.setScalar(scale);
    clone.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    clone.traverse((object) => {
      if ((object as THREE.Mesh).isMesh) {
        const mesh = object as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);
  return <group position={[12,0,-10]} rotation={[0,-.08,0]}><primitive object={model}/></group>;
}

function Vegetation() {
  const { scene: foliageScene } = useGLTF(FOLIAGE_MODEL_URL);
  const { scene: bushScene } = useGLTF(BUSH_MODEL_URL);
  const plants = useMemo(() => {
    const placements: Array<{x:number;z:number;scale:number;rotation:number;kind:"foliage"|"bush"}> = [
      {x:-25,z:-38,scale:2.6,rotation:.2,kind:"foliage"},
      {x:-21,z:-31,scale:2.1,rotation:1.4,kind:"foliage"},
      {x:25,z:-42,scale:2.5,rotation:-.5,kind:"foliage"},
      {x:29,z:-28,scale:2.2,rotation:2.1,kind:"foliage"},
      {x:-28,z:-2,scale:2.3,rotation:2.7,kind:"foliage"},
      {x:27,z:2,scale:2.4,rotation:.8,kind:"foliage"},
      {x:-23,z:13,scale:1.9,rotation:1.8,kind:"foliage"},
      {x:24,z:15,scale:2.1,rotation:-1.2,kind:"foliage"},
      {x:-22,z:-22,scale:1.35,rotation:.4,kind:"bush"},
      {x:-25,z:-16,scale:1.15,rotation:2.2,kind:"bush"},
      {x:25,z:-20,scale:1.25,rotation:-.8,kind:"bush"},
      {x:29,z:-12,scale:1.1,rotation:1.6,kind:"bush"},
      {x:-24,z:6,scale:1.3,rotation:2.8,kind:"bush"},
      {x:24,z:8,scale:1.2,rotation:.1,kind:"bush"},
      {x:-17,z:-35,scale:1.1,rotation:1.1,kind:"bush"},
      {x:18,z:-36,scale:1.25,rotation:-1.9,kind:"bush"}
    ];
    return placements.map((placement, index) => {
      const source = placement.kind === "foliage" ? foliageScene : bushScene;
      const clone = cloneSkeleton(source) as THREE.Group;
      const bounds = new THREE.Box3().setFromObject(clone);
      const size = bounds.getSize(new THREE.Vector3());
      const height = Math.max(size.y, .001);
      const targetHeight = placement.kind === "foliage" ? 2.8 : 1.65;
      const scale = targetHeight / height * placement.scale;
      clone.scale.setScalar(scale);
      clone.position.set(0, -bounds.min.y * scale, 0);
      clone.traverse((object) => {
        if ((object as THREE.Mesh).isMesh) {
          const mesh = object as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
        }
      });
      return { clone, ...placement, key: index };
    });
  }, [foliageScene, bushScene]);
  return <group>{plants.map((plant) =>
    <group key={plant.key} position={[plant.x,0,plant.z]} rotation={[0,plant.rotation,0]}>
      <primitive object={plant.clone}/>
    </group>
  )}</group>;
}
function Sedan() {
  return <group position={[-5,0,4]} rotation={[0,.18,0]}>
    <RoundedBox args={[4.8,.78,2.02]} radius={.28} smoothness={5} position={[0,1.03,0]} castShadow><meshPhysicalMaterial color="#171a24" metalness={.82} roughness={.22} clearcoat={1}/></RoundedBox>
    <RoundedBox args={[2.7,.86,1.8]} radius={.35} smoothness={6} position={[-.25,1.72,0]} castShadow><meshStandardMaterial color="#252a37" metalness={.55} roughness={.18}/></RoundedBox>
    <mesh position={[-.25,1.72,.92]}><boxGeometry args={[2.25,.62,.045]}/><meshPhysicalMaterial color="#617987" metalness={.8} roughness={.12} transparent opacity={.78}/></mesh>
    <mesh position={[-.25,1.72,-.92]}><boxGeometry args={[2.25,.62,.045]}/><meshPhysicalMaterial color="#617987" metalness={.8} roughness={.12} transparent opacity={.78}/></mesh>
    <mesh position={[1.15,1.15,.99]}><boxGeometry args={[.38,.22,.045]}/><meshStandardMaterial color="#f2d4b0" emissive="#ffb56f" emissiveIntensity={1.5}/></mesh>
    <mesh position={[1.15,1.15,-.99]}><boxGeometry args={[.38,.22,.045]}/><meshStandardMaterial color="#ed4268" emissive="#d52c52" emissiveIntensity={1.1}/></mesh>
    <mesh position={[1.5,.78,0]}><boxGeometry args={[.08,.28,1.45]}/><meshStandardMaterial color="#a6a2a3" metalness={.8}/></mesh>
    {[-1.55,1.45].flatMap(x=>[-.96,.96].map(z=><group key={x+"-"+z} position={[x,.68,z]} rotation={[Math.PI/2,0,0]}><mesh><cylinderGeometry args={[.58,.58,.25,32]}/><meshStandardMaterial color="#101117" roughness={.95}/></mesh><mesh position={[0,0,.15]}><cylinderGeometry args={[.31,.31,.05,24]}/><meshStandardMaterial color="#a6a4a8" metalness={.85} roughness={.2}/></mesh><mesh position={[0,0,.19]}><cylinderGeometry args={[.1,.1,.055,16]}/><meshStandardMaterial color="#272832" metalness={.6}/></mesh></group>))}
    <mesh position={[0,.32,0]}><boxGeometry args={[4.3,.16,1.65]}/><meshStandardMaterial color="#12131a" metalness={.5}/></mesh>
  </group>;
}

function WaterTower() {
  return <group position={[22,0,-26]}>
    <mesh position={[0,5.7,0]} castShadow><cylinderGeometry args={[2.2,2.8,4.6,16,1,true]}/><meshStandardMaterial color="#4c4652" metalness={.45} roughness={.62} side={THREE.DoubleSide}/></mesh>
    <mesh position={[0,8.05,0]}><cylinderGeometry args={[2.15,2.15,.22,20]}/><meshStandardMaterial color="#25232c" metalness={.55}/></mesh>
    <mesh position={[0,3.25,0]}><cylinderGeometry args={[2.4,2.4,.18,20]}/><meshStandardMaterial color="#27242d"/></mesh>
    {[[-1.65,3.5,-1.65],[1.65,3.5,-1.65],[-1.65,3.5,1.65],[1.65,3.5,1.65]].map(([x,y,z],i)=><mesh key={i} position={[x,y,z]} rotation={[0,0,(x as number)>0?-.3:.3]}><cylinderGeometry args={[.09,.13,7.1,10]}/><meshStandardMaterial color="#3a333d" metalness={.55}/></mesh>)}
    <mesh position={[0,1.2,0]}><cylinderGeometry args={[.12,.12,2.4,8]}/><meshStandardMaterial color="#3c3540"/></mesh>
    <mesh position={[0,9.3,0]}><cylinderGeometry args={[.1,.1,2.2,8]}/><meshStandardMaterial color="#38323d"/></mesh>
    <mesh position={[0,10.45,0]}><sphereGeometry args={[.16,12,12]}/><meshStandardMaterial color="#f0a2ce" emissive="#e65bb8" emissiveIntensity={1.2}/></mesh>
    <pointLight position={[0,9.5,0]} color="#e65bb8" intensity={3} distance={12}/>
  </group>;
}

function Windmill() {
  const blades=useRef<THREE.Group>(null);
  useFrame((_,d)=>{if(blades.current)blades.current.rotation.z+=d*.18});
  return <group position={[-25,0,-30]}>
    <mesh position={[0,4.3,0]} rotation={[0,0,-.06]}><cylinderGeometry args={[.25,.58,8.6,8]}/><meshStandardMaterial color="#625360" metalness={.45} roughness={.65}/></mesh>
    <mesh position={[0,8.6,0]}><boxGeometry args={[1.3,.75,.9]}/><meshStandardMaterial color="#51404e" metalness={.45}/></mesh>
    <group ref={blades} position={[0,8.6,.55]}>
      {[0,Math.PI/2,Math.PI,Math.PI*1.5].map((a,i)=><group key={i} rotation={[0,0,a]}><mesh position={[0,2.2,0]}><boxGeometry args={[.22,4.1,.08]}/><meshStandardMaterial color="#c2a9b5" metalness={.65} roughness={.4}/></mesh><mesh position={[0,3.8,.03]}><boxGeometry args={[.72,.65,.1]}/><meshStandardMaterial color="#ded0d2" metalness={.5}/></mesh></group>)}
      <mesh><cylinderGeometry args={[.35,.35,.8,16]}/><meshStandardMaterial color="#d0bbc8" metalness={.7}/></mesh>
    </group>
    <pointLight position={[0,8.6,1]} color="#ff6fc9" intensity={1.2} distance={7}/>
  </group>;
}

function UtilityPole({position}:{position:V3}) {
  return <group position={position}>
    <mesh position={[0,4,0]}><cylinderGeometry args={[.12,.18,8,8]}/><meshStandardMaterial color="#332a35" roughness={.9}/></mesh>
    <mesh position={[0,7.6,0]}><boxGeometry args={[2.1,.16,.18]}/><meshStandardMaterial color="#3e3340"/></mesh>
    {[-.8,0,.8].map(x=><mesh key={x} position={[x,8,0]}><cylinderGeometry args={[.06,.06,.65,8]}/><meshStandardMaterial color="#d1a2c2" emissive="#a9579a" emissiveIntensity={.3}/></mesh>)}
    <mesh position={[0,7.95,0]}><boxGeometry args={[2.3,.08,.28]}/><meshStandardMaterial color="#302833"/></mesh>
  </group>;
}

function UtilityWire({from,to}:{from:V3;to:V3}) {
  const geometry=useMemo(()=>{
    const curve=new THREE.CatmullRomCurve3([
      new THREE.Vector3(...from),
      new THREE.Vector3((from[0]+to[0])*.5,(from[1]+to[1])*.5-.85,(from[2]+to[2])*.5),
      new THREE.Vector3(...to)
    ]);
    return new THREE.TubeGeometry(curve,24,.025,6,false);
  },[from,to]);
  return <mesh geometry={geometry}><meshStandardMaterial color="#211c28" metalness={.25} roughness={.85}/></mesh>;
}

function Character({hero,walking}:{hero:React.RefObject<THREE.Group>;walking:boolean}) {
  const { scene, animations } = useGLTF(JESSE_MODEL_URL);
  const model = useMemo(() => {
    const clone = cloneSkeleton(scene) as THREE.Group;
    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 2.25 / Math.max(size.y, .001);
    clone.scale.setScalar(scale);
    clone.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    clone.traverse((object) => {
      if ((object as THREE.Mesh).isMesh) {
        const mesh = object as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);
  const mixer = useMemo(() => new THREE.AnimationMixer(model), [model]);
  const walkClip = useMemo(() => animations.find((clip) => /walk|run/i.test(clip.name)), [animations]);
  const idleClip = useMemo(() => animations.find((clip) => /idle|stand/i.test(clip.name)), [animations]);
  const bones = useMemo(() => {
    const found: Array<{ bone: THREE.Bone; kind: "arm" | "leg"; side: number; baseX: number }> = [];
    model.traverse((object) => {
      if (object.type !== "Bone") return;
      const name = object.name.toLowerCase();
      const kind = /upper.?arm|arm_l|arm_r|leftarm|rightarm|thigh|upper.?leg|upleg|leg_l|leg_r/.test(name)
        ? (/arm|shoulder/.test(name) ? "arm" : "leg")
        : null;
      if (!kind) return;
      const side = /left|_l\b|\.l\b/.test(name) ? -1 : /right|_r\b|\.r\b/.test(name) ? 1 : 0;
      found.push({ bone: object as THREE.Bone, kind, side, baseX: (object as THREE.Bone).rotation.x });
    });
    return found;
  }, [model]);
  useEffect(() => {
    const clip = walking ? walkClip : idleClip;
    if (!clip) return;
    const action = mixer.clipAction(clip);
    action.reset().fadeIn(.22).play();
    return () => { action.fadeOut(.18); };
  }, [mixer, walking, walkClip, idleClip]);
  useFrame((state, delta) => {
    mixer.update(delta);
    if (!walkClip && bones.length) {
      const phase = state.clock.elapsedTime * 8.5;
      for (const item of bones) {
        const offset = item.side === 0 ? 0 : item.side > 0 ? Math.PI : 0;
        const amplitude = item.kind === "leg" ? .48 : .28;
        item.bone.rotation.x = item.baseX + (walking ? Math.sin(phase + offset) * amplitude : 0);
      }
    }
  });
  return <group ref={hero} position={[0,0,7]}>
    <group>
      <primitive object={model}/>
    </group>
  </group>;
}

function BenchProp() {
  const { scene } = useGLTF(BENCH_MODEL_URL);
  const model = useMemo(() => {
    const clone = cloneSkeleton(scene) as THREE.Group;
    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 2.7 / Math.max(size.x, size.z, .001);
    clone.scale.setScalar(scale);
    clone.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    clone.traverse((object) => {
      if ((object as THREE.Mesh).isMesh) {
        (object as THREE.Mesh).castShadow = true;
        (object as THREE.Mesh).receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);
  return <group position={[-8.5,0,-2.5]} rotation={[0,-.18,0]}><primitive object={model}/></group>;
}

function RockScatter() {
  const { scene } = useGLTF(ROCK_MODEL_URL);
  const rocks = useMemo(() => {
    const placements = [
      [-31,-42,.9],[-27,-34,.65],[-30,-25,1.05],[-26,-8,.75],[-31,5,.9],
      [-27,17,.7],[-19,-45,.8],[-14,-39,.55],[19,-45,.75],[25,-36,1.05],
      [31,-30,.7],[29,-5,.9],[31,11,.65],[23,19,.85],[15,-40,.6],
      [-32,-16,.55],[-20,8,.7],[20,5,.8],[27,16,.55],[-29,24,.7]
    ] as const;
    return placements.map(([x,z,scale], index) => {
      const clone = cloneSkeleton(scene) as THREE.Group;
      const bounds = new THREE.Box3().setFromObject(clone);
      const size = bounds.getSize(new THREE.Vector3());
      const factor = scale / Math.max(size.y, .001);
      clone.scale.setScalar(factor);
      clone.position.set(0,-bounds.min.y*factor,0);
      clone.rotation.y = index * 1.73;
      clone.traverse((object) => {
        if ((object as THREE.Mesh).isMesh) {
          const mesh = object as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
        }
      });
      return {clone,x,z,index};
    });
  },[scene]);
  return <group>{rocks.map((rock)=><group key={rock.index} position={[rock.x,0,rock.z]}><primitive object={rock.clone}/></group>)}</group>;
}

function Scene({hero,walking}:{hero:React.RefObject<THREE.Group>;walking:boolean}) {
  return <>
    <Sky/><fog attach="fog" args={["#4d2c4a",48,155]}/>
    <ambientLight intensity={.48} color="#b18aa9"/>
    <hemisphereLight args={["#f2b1d1","#241d2c",1.15]}/>
    <directionalLight position={[-22,28,15]} intensity={2.1} color="#ffc39c" castShadow shadow-mapSize={[2048,2048]} shadow-camera-left={-45} shadow-camera-right={45} shadow-camera-top={45} shadow-camera-bottom={-45}/>
    <pointLight position={[-14,5,-8]} color="#ed4ebd" intensity={45} distance={35}/>
    <pointLight position={[12,4,-8]} color="#e95cae" intensity={35} distance={32}/>
    <pointLight position={[0,7,9]} color="#ff9a6d" intensity={12} distance={25}/>
    <Terrain/><MountainRange/><Asphalt/><Building/>
    <Pump position={[-18.5,0,-5]}/><Pump position={[-10,0,-5]}/>
    <RV/><Vegetation/><RockScatter/><Sedan/><BenchProp/><WaterTower/><Windmill/>
    <UtilityPole position={[-30,0,-13]}/><UtilityPole position={[-2,0,-29]}/><UtilityPole position={[27,0,-19]}/><UtilityWire from={[-30,8,-13]} to={[-2,8,-29]}/><UtilityWire from={[-2,8,-29]} to={[27,8,-19]}/>
    <Character hero={hero} walking={walking}/>
    <ContactShadows position={[0,-.015,7]} opacity={.55} scale={16} blur={2.8} far={5}/>
  </>;
}

function CameraRig({hero,keys,look,zoom,setWalking}:{hero:React.RefObject<THREE.Group>;keys:React.RefObject<Record<string,boolean>>;look:React.RefObject<{x:number;y:number}>;zoom:React.RefObject<number>;setWalking:(v:boolean)=>void}) {
  const camera=useRef(new THREE.Vector3(0,6.5,23));
  useFrame((state,delta)=>{
    const k=keys.current,dx=Number(!!(k.d||k.arrowright))-Number(!!(k.a||k.arrowleft)),dz=Number(!!(k.s||k.arrowdown))-Number(!!(k.w||k.arrowup));
    const moving=!!(dx||dz);setWalking(moving);
    if(hero.current&&moving){
        const speed=delta*(k.shift?7:4.2);
      hero.current.position.x=V.clamp(hero.current.position.x+dx*speed,-29,29);
      hero.current.position.z=V.clamp(hero.current.position.z+dz*speed,-3,20);
      hero.current.rotation.y=V.damp(hero.current.rotation.y,Math.atan2(dx,dz),7,delta);
    }
    const yaw=look.current.x*.0016;
    const target=new THREE.Vector3(hero.current.position.x+Math.sin(yaw)*2.5,6.3+look.current.y*.003,hero.current.position.z+17+zoom.current);
    camera.current.lerp(target,1-Math.exp(-delta*3.2));
    state.camera.position.copy(camera.current);
    state.camera.lookAt(hero.current.position.x,2.5,hero.current.position.z-7);
  });
  return null;
}

useGLTF.preload(JESSE_MODEL_URL);
useGLTF.preload(BENCH_MODEL_URL);
useGLTF.preload(ASPHALT_MODEL_URL);
useGLTF.preload(FLEETWOOD_MODEL_URL);
useGLTF.preload(FOLIAGE_MODEL_URL);
useGLTF.preload(BUSH_MODEL_URL);
useGLTF.preload(MOON_MODEL_URL);
useGLTF.preload(ROCK_MODEL_URL);

function World() {
  const [walking,setWalking]=useState(false);
  const keys=useRef<Record<string,boolean>>({});
  const look=useRef({x:0,y:0});
  const zoom=useRef(0);
  const hero=useRef<THREE.Group>(null!);
  const drag=useRef(false);
  useEffect(()=>{
    const down=(e:KeyboardEvent)=>{if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(e.key.toLowerCase())){keys.current[e.key.toLowerCase()]=true;e.preventDefault();}};
    const up=(e:KeyboardEvent)=>{keys.current[e.key.toLowerCase()]=false;};
    const clear=()=>{keys.current={};drag.current=false;};
    const wheel=(e:WheelEvent)=>{zoom.current=V.clamp(zoom.current+e.deltaY*.008,-5,13);};
    window.addEventListener("keydown",down);window.addEventListener("keyup",up);window.addEventListener("blur",clear);window.addEventListener("wheel",wheel,{passive:true});
    return()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);window.removeEventListener("blur",clear);window.removeEventListener("wheel",wheel);};
  },[]);
  return <Canvas shadows dpr={[1,2]} camera={{position:[0,6.5,23],fov:48,near:.1,far:260}} gl={{antialias:true,powerPreference:"high-performance",toneMapping:THREE.ACESFilmicToneMapping,toneMappingExposure:1.16}} onPointerDown={()=>{drag.current=true;}} onPointerUp={()=>{drag.current=false;}} onPointerLeave={()=>{drag.current=false;}} onPointerMove={e=>{if(drag.current){look.current.x+=e.nativeEvent.movementX;look.current.y=V.clamp(look.current.y+e.nativeEvent.movementY,-220,220);}}}>
    <Scene hero={hero} walking={walking}/><CameraRig hero={hero} keys={keys} look={look} zoom={zoom} setWalking={setWalking}/>
  </Canvas>;
}

export default function App() {
  const [panel,setPanel]=useState("home");
  const content:Record<string,{title:string;accent:string;copy:string}> = {
    home:{title:"Younes",accent:"Azadi",copy:"Developer, security enthusiast and builder. I turn complex ideas into useful things."},
    about:{title:"Beyond",accent:"the code",copy:"I build software, explore web security and spend my time learning by making real projects."},
    projects:{title:"Selected",accent:"work",copy:"TradeLog · Interactive portfolio · Security and automation tools."},
    skills:{title:"Tools of",accent:"the trade",copy:"TypeScript · React · Rust · Go · Python · Linux · Web security."},
    contact:{title:"Let's",accent:"talk",copy:"Have a project, an idea or a good challenge? Get in touch."}
  };
  const active=content[panel];
  return <main className="world-app">
    <World/>
    <div className="world-vignette"/>
    <header className="world-header">
      <a className="world-logo" href="#home" onClick={()=>setPanel("home")}>YA<span>.</span></a>
      <nav aria-label="Portfolio navigation">{Object.keys(content).map(item=><button key={item} className={panel===item?"active":""} onClick={()=>setPanel(item)}>{item}</button>)}</nav>
      <span className="world-status"><i/> AVAILABLE FOR INTERESTING WORK</span>
    </header>
    <section className="world-copy" key={panel}>
      <span className="world-kicker">PORTFOLIO / 2026</span>
      <h1>{active.title}<br/><em>{active.accent}</em></h1>
      <p className="world-role">DEVELOPER <b>·</b> SECURITY <b>·</b> TRADER</p>
      <p className="world-description">{active.copy}</p>
      <div className="world-actions">
        <button className="world-cta" onClick={()=>setPanel(panel==="home"?"projects":"home")}>{panel==="home"?"EXPLORE PROJECTS":"BACK TO WORLD"} <span>↗</span></button>
        <span className="world-coord">34° 38' N / 50° 52' E<br/>DESERT OUTPOST</span>
      </div>
    </section>
    <div className="world-controls"><span className="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> MOVE</span><span>DRAG TO LOOK</span><span>SCROLL TO EXPLORE</span><span>SHIFT RUN</span></div>
    <div className="world-scroll"><span>AN INTERACTIVE WORLD</span><i/></div>
    <div className="world-grain"/>
  </main>;
}
