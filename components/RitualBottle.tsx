"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import s from "./RitualBottle.module.css";
import ScentNoteIcon from "./ScentNoteIcon";
import { notePresence, type RitualNote } from "@/lib/scentRitual";

type Props = { name: string; image: string; concentration: string; notes: RitualNote[]; minutes: number; active: boolean; playing: boolean; onSpray: () => void };
// Normalised label bounds in each supplied photograph, used as the front material.
const appearances: Record<string, { crop: [number, number, number, number]; glass: number; liquid: number; light: number; glow: string }> = {
  "RIVA": { crop: [.299,.337,.407,.499], glass: 0xffecda, liquid: 0xe8c792, light: 0xffe7cc, glow: "#bc8f6540" },
  "Arctic Wave": { crop: [.333,.351,.33,.39], glass: 0xe2f2ff, liquid: 0xc8e0ea, light: 0xcce8ff, glow: "#579cbd45" },
  "Desert Tonka": { crop: [.321,.367,.341,.385], glass: 0xffedc9, liquid: 0xe8bd73, light: 0xffe7ba, glow: "#b78a4540" },
  "Silent Gold": { crop: [.353,.369,.31,.369], glass: 0xffedc9, liquid: 0xdcae54, light: 0xffe7ba, glow: "#b78a4540" },
  "Zyrox": { crop: [.36,.4,.292,.331], glass: 0xe2f2ff, liquid: 0xb6d5ec, light: 0xcce8ff, glow: "#579cbd45" },
  "SYRA": { crop: [.318,.38,.372,.403], glass: 0xffecdc, liquid: 0xf0cfad, light: 0xffe1cb, glow: "#d2a38c40" },
  "RANK": { crop: [.333,.377,.333,.391], glass: 0xece5d5, liquid: 0xb7a486, light: 0xeadac0, glow: "#8e755640" },
};
type Controls = { open: (value: boolean) => void; spray: () => void; rotate: (amount: number) => void };

export default function RitualBottle({ name, image, concentration, notes, minutes, active, playing: journeyPlaying, onSpray }: Props) {
  const appearance = appearances[name] || appearances["Desert Tonka"];
  const mount = useRef<HTMLDivElement>(null);
  const controls = useRef<Controls | null>(null);
  const [opened, setOpened] = useState(false);
  const onSprayRef = useRef(onSpray);
  useEffect(() => { onSprayRef.current = onSpray; }, [onSpray]);
  const [spraying, setSpraying] = useState(false);
  const [burst, setBurst] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    setReady(false); setFailed(false); setOpened(false); setSpraying(false);
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" }); }
    catch { setFailed(true); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = .95;
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, .1, 60);
    camera.position.set(0, 2.6, 8.7); camera.lookAt(0, 2.1, 0);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, .04);
    scene.environment = environment.texture;
    room.dispose(); pmrem.dispose();
    scene.add(new THREE.HemisphereLight(0xffefd5, 0x382417, .8));
    const key = new THREE.DirectionalLight(appearance.light, 2); key.position.set(-3, 5, 4); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, 3); rim.position.set(3, 4, -2); scene.add(rim);
    const front = new THREE.DirectionalLight(0xffffff, .8); front.position.set(0, 2, 5); scene.add(front);
    const bottle = new THREE.Group(); scene.add(bottle);
    bottle.rotation.y = -.18;
    const gold = new THREE.MeshStandardMaterial({ color: 0xd4a74f, metalness: 1, roughness: .22 });
    const darkGold = new THREE.MeshStandardMaterial({ color: 0x967132, metalness: .95, roughness: .3 });
    const glass = new THREE.MeshPhysicalMaterial({ color: appearance.glass, metalness: .15, roughness: .06, transmission: .1, thickness: .18, ior: 1.45, transparent: true, opacity: .24, clearcoat: 1, envMapIntensity: 1.2 });
    const liquid = new THREE.MeshPhysicalMaterial({ color: appearance.liquid, roughness: .13, metalness: .05, transparent: true, opacity: .28, transmission: .75, thickness: .5 });
    function mesh(geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D, y: number) { const item = new THREE.Mesh(geometry, material); item.position.y = y; parent.add(item); return item; }
    mesh(new RoundedBoxGeometry(2.12, 2.62, .86, 5, .14), glass, bottle, 1.7);
    const edgeMaterial = new THREE.LineBasicMaterial({color:0xf6e6c6,transparent:true,opacity:.35});
    const edgeGeometry = new THREE.EdgesGeometry(new RoundedBoxGeometry(2.12,2.62,.86,3,.14),35);
    const edges = new THREE.LineSegments(edgeGeometry,edgeMaterial);edges.position.y=1.7;bottle.add(edges);
    mesh(new RoundedBoxGeometry(1.86, 2.18, .62, 4, .12), liquid, bottle, 1.62);
    mesh(new RoundedBoxGeometry(2.0, .16, .8, 3, .06), glass, bottle, .43);
    mesh(new THREE.CylinderGeometry(.3, .36, .23, 48), glass, bottle, 3.04);
    mesh(new THREE.CylinderGeometry(.29, .29, .3, 48), gold, bottle, 3.21);
    const atomizer = new THREE.Group(); atomizer.position.y = 3.42; bottle.add(atomizer);
    mesh(new THREE.CylinderGeometry(.2, .2, .2, 40), gold, atomizer, 0);
    const nozzle = mesh(new THREE.CylinderGeometry(.055, .055, .025, 24), new THREE.MeshStandardMaterial({ color: 0x211a12, metalness: .6, roughness: .3 }), atomizer, .02);
    nozzle.rotation.x = Math.PI/2; nozzle.position.z = .203;
    const tube = mesh(new THREE.CylinderGeometry(.022, .022, 2.1, 12), new THREE.MeshStandardMaterial({color:0xf3dfb5,transparent:true,opacity:.45}), bottle, 1.91); tube.position.z = -.18;
    const cap = new THREE.Group(); cap.position.y = 3.48; bottle.add(cap);
    mesh(new THREE.CylinderGeometry(.49, .49, .68, 64), gold, cap, .03);
    mesh(new THREE.CylinderGeometry(.5, .5, .055, 64), gold, cap, .395);
    mesh(new THREE.CylinderGeometry(.5, .5, .045, 64), darkGold, cap, -.335);
    // A diamond bump texture wraps the cylindrical cap without distorting its silhouette.
    const knurlCanvas=document.createElement("canvas");knurlCanvas.width=128;knurlCanvas.height=128;
    const kctx=knurlCanvas.getContext("2d")!;kctx.fillStyle="#888";kctx.fillRect(0,0,128,128);kctx.strokeStyle="#eee";kctx.lineWidth=3;
    for(let i=-128;i<256;i+=16){kctx.beginPath();kctx.moveTo(i,0);kctx.lineTo(i+128,128);kctx.stroke();kctx.beginPath();kctx.moveTo(i,0);kctx.lineTo(i-128,128);kctx.stroke();}
    const knurlTexture=new THREE.CanvasTexture(knurlCanvas);knurlTexture.wrapS=knurlTexture.wrapT=THREE.RepeatWrapping;knurlTexture.repeat.set(4,1);
    const knurledGold=gold.clone();knurledGold.bumpMap=knurlTexture;knurledGold.bumpScale=.018;knurledGold.roughness=.3;
    (cap.children[0] as THREE.Mesh).material=knurledGold;
    const labelCanvas = document.createElement("canvas"); labelCanvas.width=768;labelCanvas.height=880;
    const ctx = labelCanvas.getContext("2d")!;
    ctx.fillStyle="#f2e2be";ctx.fillRect(0,0,768,880);
    ctx.strokeStyle="#b58a40";ctx.lineWidth=5;ctx.strokeRect(18,18,732,844);
    ctx.fillStyle="#352317";ctx.textAlign="center";ctx.font="28px Georgia";ctx.fillText("HOUSE OF EON",384,150);ctx.font="52px Georgia";ctx.fillText(name,384,410);ctx.font="20px Georgia";ctx.fillText(`50ML · ${concentration.toUpperCase()}`,384,790);
    const texture = new THREE.CanvasTexture(labelCanvas); texture.colorSpace=THREE.SRGBColorSpace; texture.anisotropy=renderer.capabilities.getMaxAnisotropy();
    const label = mesh(new THREE.PlaneGeometry(1.77,2.01),new THREE.MeshBasicMaterial({map:texture,toneMapped:false}),bottle,1.73);label.position.z=.437;
    let disposed=false;
    const reference = new window.Image(); reference.onload=()=>{if(disposed)return;const w=reference.naturalWidth,h=reference.naturalHeight; const crop=appearance.crop;ctx.drawImage(reference,w*crop[0],h*crop[1],w*crop[2],h*crop[3],0,0,768,880);texture.needsUpdate=true;};reference.src=image;
    const backCanvas=document.createElement("canvas");backCanvas.width=512;backCanvas.height=512;const bctx=backCanvas.getContext("2d")!;bctx.fillStyle="#e9d9b7";bctx.fillRect(0,0,512,512);bctx.fillStyle="#5b4527";bctx.textAlign="center";bctx.font="25px Georgia";bctx.fillText("HOUSE OF EON",256,175);bctx.font="18px Georgia";bctx.fillText("TIMELESS SCENT.",256,245);bctx.fillText("LASTING IMPRESSION.",256,280);bctx.font="14px Georgia";bctx.fillText("50 ML",256,360);
    const backTexture=new THREE.CanvasTexture(backCanvas);backTexture.colorSpace=THREE.SRGBColorSpace;
    const back=mesh(new THREE.PlaneGeometry(1.13,1.13),new THREE.MeshStandardMaterial({map:backTexture,roughness:.9}),bottle,1.6);back.position.z=-.438;back.rotation.y=Math.PI;
    // Feathered contact shadow: no solid pedestal or metallic rim beneath the glass.
    const shadowCanvas = document.createElement("canvas"); shadowCanvas.width = shadowCanvas.height = 128;
    const shadowContext = shadowCanvas.getContext("2d")!;
    const shadowGradient = shadowContext.createRadialGradient(64,64,8,64,64,64);
    shadowGradient.addColorStop(0,"rgba(42,24,15,.28)"); shadowGradient.addColorStop(.45,"rgba(42,24,15,.12)"); shadowGradient.addColorStop(1,"rgba(42,24,15,0)");
    shadowContext.fillStyle=shadowGradient; shadowContext.fillRect(0,0,128,128);
    const shadowTexture=new THREE.CanvasTexture(shadowCanvas);
    const contactShadow=mesh(new THREE.PlaneGeometry(3.3,1.7),new THREE.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false}),scene,.35);
    contactShadow.rotation.x=-Math.PI/2;
    const particleCount=140;const positions=new Float32Array(particleCount*3);const seeds=Array.from({length:particleCount},()=>({x:(Math.random()-.5),y:(Math.random()-.5),speed:.8+Math.random()*1.1}));
    const particlesGeometry=new THREE.BufferGeometry();particlesGeometry.setAttribute("position",new THREE.BufferAttribute(positions,3));
    const dotCanvas=document.createElement("canvas");dotCanvas.width=64;dotCanvas.height=64;const dctx=dotCanvas.getContext("2d")!;const gradient=dctx.createRadialGradient(32,32,0,32,32,32);gradient.addColorStop(0,"rgba(255,247,226,.65)");gradient.addColorStop(.35,"rgba(255,241,201,.25)");gradient.addColorStop(1,"rgba(255,241,201,0)");dctx.fillStyle=gradient;dctx.fillRect(0,0,64,64);const mistTexture=new THREE.CanvasTexture(dotCanvas);
    const mistMaterial=new THREE.PointsMaterial({map:mistTexture,size:.23,transparent:true,opacity:0,depthWrite:false,color:0xfff1d0,blending:THREE.AdditiveBlending});
    const mist=new THREE.Points(particlesGeometry,mistMaterial);mist.frustumCulled=false;bottle.add(mist);
    let targetRotation=-.18, targetCap=0, capProgress=0, sprayAge=99, dragging=false, lastX=0, lastY=0, tilt=0, visible=true;
    let pendingSpray = false, pointerStartX = 0, pointerStartY = 0;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    const spray=()=>{if(sprayAge<1.8 || pendingSpray)return;targetCap=1;setOpened(true);pendingSpray=true;setSpraying(true);};
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    controls.current={
      open(value){targetCap=value?1:0;},
      spray,
      rotate(amount){targetRotation+=amount;},
    };
    const resize=()=>{const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();};
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);resize();
    const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;},{rootMargin:"100px"});observer.observe(host);
    const down=(event:PointerEvent)=>{if(event.pointerType==="mouse"&&event.button!==0)return;dragging=true;lastX=pointerStartX=event.clientX;lastY=pointerStartY=event.clientY;renderer.domElement.setPointerCapture(event.pointerId);};
    const move=(event:PointerEvent)=>{if(!dragging)return;targetRotation+=(event.clientX-lastX)*.012;tilt=Math.max(-.17,Math.min(.17,tilt+(event.clientY-lastY)*.003));lastX=event.clientX;lastY=event.clientY;};
    const up=(event:PointerEvent)=>{
      if(!dragging)return;
      dragging=false;
      if(Math.hypot(event.clientX-pointerStartX,event.clientY-pointerStartY)>7)return;
      const rect=renderer.domElement.getBoundingClientRect();
      pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);
      raycaster.setFromCamera(pointer,camera);
      if(raycaster.intersectObject(bottle,true).length){
        if(targetCap===0){targetCap=1;setOpened(true);}else{spray();}
      }
    };
    const lost=(event:Event)=>{event.preventDefault();renderer.setAnimationLoop(null);setFailed(true);};
    renderer.domElement.addEventListener("pointerdown",down);renderer.domElement.addEventListener("pointermove",move);renderer.domElement.addEventListener("pointerup",up);renderer.domElement.addEventListener("pointercancel",up);renderer.domElement.addEventListener("webglcontextlost",lost);
    let previous=performance.now();
    renderer.setAnimationLoop((now)=>{
      const dt=Math.min((now-previous)/1000,.05);previous=now;if(!visible||document.hidden)return;
      const ease=reduced.matches?1:1-Math.exp(-dt*8);
      bottle.rotation.y+=(targetRotation-bottle.rotation.y)*ease;bottle.rotation.x+=(tilt-bottle.rotation.x)*ease;
      capProgress+=(targetCap-capProgress)*ease;cap.position.y=3.48+capProgress*.22;cap.position.x=capProgress*1.55;cap.rotation.z=-capProgress*.48;
      if(pendingSpray && capProgress>.94){pendingSpray=false;sprayAge=0;setSpraying(true);setBurst(value=>value+1);onSprayRef.current();}
      if(sprayAge<1.8){sprayAge+=dt;const t=sprayAge;for(let i=0;i<particleCount;i++){const p=seeds[i];positions[i*3]=p.x*t*2.2;positions[i*3+1]=3.45+p.y*t*.9+t*.35;positions[i*3+2]=.25+t*p.speed*2;}particlesGeometry.attributes.position.needsUpdate=true;mistMaterial.opacity=reduced.matches?.15:Math.max(0,.7*(1-t/1.8));atomizer.position.y=3.42-Math.max(0,1-t*5)*.065;if(sprayAge>=1.8){setSpraying(false);mistMaterial.opacity=0;}} 
      renderer.render(scene,camera);
    });
    setReady(true);
    return ()=>{disposed=true;controls.current=null;reference.onload=null;resizeObserver.disconnect();observer.disconnect();renderer.setAnimationLoop(null);renderer.domElement.removeEventListener("pointerdown",down);renderer.domElement.removeEventListener("pointermove",move);renderer.domElement.removeEventListener("pointerup",up);renderer.domElement.removeEventListener("pointercancel",up);renderer.domElement.removeEventListener("webglcontextlost",lost);const geometries=new Set<THREE.BufferGeometry>();const materials=new Set<THREE.Material>();scene.traverse(object=>{if(object instanceof THREE.Mesh||object instanceof THREE.Points){geometries.add(object.geometry);const list=Array.isArray(object.material)?object.material:[object.material];list.forEach(m=>materials.add(m));}});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());edgeGeometry.dispose();edgeMaterial.dispose();texture.dispose();shadowTexture.dispose();backTexture.dispose();mistTexture.dispose();knurlTexture.dispose();environment.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();};
  },[name,image,concentration,appearance]);
  return <div className={s.studio}>
    <div className={s.stage} style={{ "--studio-glow": appearance.glow } as CSSProperties}>
      <div className={s.heading}><span>A LITTLE SPRAY. A WHOLE NEW MOOD.</span><span>UNCAP · SPRAY · PLAY</span></div>
      <div ref={mount} className={s.canvas} role="img" aria-label={`3D ${name} bottle. Tap to lift the cap, then tap to spray. Drag to rotate.`} />
      {!ready&&!failed&&<div className={s.loading}>Crafting your bottle…</div>}
      {failed&&<div className={s.fallback}><img src={image} alt={`${name} bottle`} /><p>3D is unavailable on this device. Use “Spray now” to explore the animated scent story.</p></div>}
      {active && <div key={burst} className={s.notes} style={{animationPlayState:journeyPlaying?"running":"paused"}} aria-label="Notes in the air">{notes.map((note,i)=>{
        const presence=notePresence(note.phase,minutes);
        return <div key={note.name} className={s.note} style={{"--index":i,"--presence":presence,animationPlayState:journeyPlaying?"running":"paused"} as CSSProperties}><ScentNoteIcon kind={note.kind}/><span>{note.name}</span></div>;
      })}</div>}
      <div className={s.stageFoot}><span>{spraying?"A cloud of possibility.":opened?"Go on. Make it mist.":"Your next obsession?"}</span><small>DRAG TO ROTATE · TAP THE BOTTLE TO {opened?"SPRAY":"UNCAP"}</small></div>
    </div>
    <div className={s.controls}>
      <button type="button" className={s.capButton} disabled={!ready||failed||spraying} onClick={()=>{setOpened(!opened);controls.current?.open(!opened);}} aria-pressed={opened}>{opened?"Replace cap":"Lift the cap"}</button>
      <button type="button" className={s.sprayButton} disabled={(!ready&&!failed)||spraying} onClick={()=>{if(failed){onSprayRef.current();}else{controls.current?.spray();}}}>{spraying?"Releasing the mist…":active?"Spray again":"Spray now"}<span aria-hidden="true">✧</span></button>
      <button type="button" className={s.rotate} aria-label="Rotate bottle" disabled={!ready||failed} onClick={()=>controls.current?.rotate(Math.PI/4)}>↻</button>
    </div>
    <span className={s.status} role="status">{spraying?"Fragrance released. Your scent journey has begun.":opened?"Cap lifted. Ready to spray.":"Tap the bottle or use the controls to begin."}</span>
  </div>;
}
