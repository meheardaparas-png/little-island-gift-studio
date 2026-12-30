import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars, OrbitControls, Text, Html } from '@react-three/drei';
import { createClient } from '@supabase/supabase-js';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { Heart, ImagePlus, Music2, Sparkles as SparkleIcon, Eye, ArrowLeft, Copy, Check, WandSparkles, Play, ChevronRight, Volume2, Trash2, ExternalLink, Share2 } from 'lucide-react';
import './style.css';

const supabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
  ? createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY) : null;
const emptyGift = { from:'Your name', to:'Someone special', message:'Every moment with you feels like magic. Thank you for being my favourite part of every day. Here is to all the beautiful memories still waiting for us.', photos:[], musicUrl:'', title:'Our little universe' };
const makeId = () => crypto.randomUUID ? crypto.randomUUID().replaceAll('-','').slice(0,18) : Math.random().toString(36).slice(2)+Date.now().toString(36);

function Palm({x,z,scale=1,rotation=0}) {
 return <group position={[x,-.55,z]} rotation={[0,rotation,0]} scale={scale}>
  <mesh position={[0,.65,0]} rotation={[0,0,-.07]}><cylinderGeometry args={[.075,.12,1.35,9]}/><meshStandardMaterial color="#79533b"/></mesh>
  {[0,1,2,3,4].map(i=><group key={i} rotation={[0,i*Math.PI*2/5,0]}>
   <mesh position={[0,1.3,.48]} rotation={[-.45,0,0]}><coneGeometry args={[.17,.95,7]}/><meshStandardMaterial color={i%2?'#286b55':'#367c5c'}/></mesh>
  </group>)}
 </group>
}
function Fire({position=[0,-.65,0]}) {
 const flame=useRef();
 useFrame(({clock})=>{if(flame.current){flame.current.scale.y=.85+Math.sin(clock.elapsedTime*7)*.18;flame.current.rotation.y=clock.elapsedTime*.7;}});
 return <group position={position}>
  <mesh><cylinderGeometry args={[.45,.52,.18,24]}/><meshStandardMaterial color="#45302a"/></mesh>
  <mesh ref={flame} position={[0,.35,0]}><coneGeometry args={[.22,.8,16]}/><meshBasicMaterial color="#ff8b39"/></mesh>
  <pointLight position={[0,.45,0]} color="#ff8a38" intensity={3} distance={5}/>
  <mesh position={[0,.16,0]}><sphereGeometry args={[.12,12,12]}/><meshBasicMaterial color="#ffe8a2"/></mesh>
 </group>
}
function Fireworks({active}) {
 const points=useRef();
 const particles=useMemo(()=>Array.from({length:260},(_,i)=>({origin:new THREE.Vector3((Math.random()-.5)*9,Math.random()*3+1,(Math.random()-.5)*7),velocity:new THREE.Vector3((Math.random()-.5)*2.8,Math.random()*3.4,(Math.random()-.5)*2.8),phase:Math.random()*Math.PI*2})),[]);
 const positions=useMemo(()=>new Float32Array(260*3),[]);
 useFrame(({clock})=>{if(!points.current)return;const t=clock.elapsedTime;particles.forEach((p,i)=>{const burst=active?1:0;const k=(t*.55+p.phase)%(Math.PI*2);positions[i*3]=p.origin.x+Math.sin(k)*p.velocity.x*burst;positions[i*3+1]=p.origin.y+Math.max(0,Math.sin(k))*p.velocity.y*burst;positions[i*3+2]=p.origin.z+Math.cos(k)*p.velocity.z*burst;});points.current.geometry.attributes.position.needsUpdate=true;});
 return <points ref={points}><bufferGeometry><bufferAttribute attach="attributes-position" count={260} array={positions} itemSize={3}/></bufferGeometry><pointsMaterial color="#ffd28d" size={.055} transparent opacity={active?.95:.2} sizeAttenuation/></points>
}
function IslandWorld({scene='arrival',photos=[]}) {
 const island=useRef(), water=useRef();
 useFrame(({clock},dt)=>{if(island.current)island.current.rotation.y+=dt*.018;if(water.current)water.current.material.opacity=.42+Math.sin(clock.elapsedTime*1.3)*.045;});
 const gallery=scene==='gallery', beach=scene==='beach', finale=scene==='finale';
 return <group>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.22,0]}><circleGeometry args={[6.7,96]}/><meshStandardMaterial color="#123b50" roughness={.22} metalness={.22}/></mesh>
  <mesh position={[0,-1.35,0]} scale={[5.7,.19,3.9]}><sphereGeometry args={[1,64,32]}/><meshStandardMaterial color="#d7b77e" roughness={1}/></mesh>
  <mesh ref={water} position={[0,-1.45,0]} scale={[6.2,.09,4.25]}><sphereGeometry args={[1,64,32]}/><meshStandardMaterial color="#1b6a7b" transparent opacity={.45} roughness={.18}/></mesh>
  <group ref={island}>
   <mesh position={[0,-.95,0]} scale={[3.1,.48,2.1]}><sphereGeometry args={[1,48,24]}/><meshStandardMaterial color="#245442"/></mesh>
   {Array.from({length:13},(_,i)=>{const a=i/13*Math.PI*2;return <Palm key={i} x={Math.cos(a)*2.8} z={Math.sin(a)*1.8} scale={.82+(i%3)*.12} rotation={-a}/>})}
   <group position={[0,-.28,2.45]}>
    <mesh position={[0,.75,0]}><torusGeometry args={[.8,.075,12,64,Math.PI]}/><meshStandardMaterial color="#d8b17c" metalness={.5}/></mesh>
    <mesh position={[-.8,.25,0]}><cylinderGeometry args={[.055,.055,1.1,10]}/><meshStandardMaterial color="#d8b17c"/></mesh>
    <mesh position={[.8,.25,0]}><cylinderGeometry args={[.055,.055,1.1,10]}/><meshStandardMaterial color="#d8b17c"/></mesh>
    <Text position={[0,1.85,0]} fontSize={.28} color="#ffe2b7" anchorX="center" outlineWidth={.012} outlineColor="#583e35">OUR LITTLE WORLD</Text>
   </group>
   <Fire position={[-1.1,-.62,-.45]}/>
   {gallery&&photos.slice(0,7).map((p,i)=><group key={i} position={[Math.cos(i/7*Math.PI*2)*1.9,.15,Math.sin(i/7*Math.PI*2)*1.15]} rotation={[0,-i/7*Math.PI*2,0]}>
      <mesh><boxGeometry args={[.95,.75,.07]}/><meshStandardMaterial color="#e8d6b7" roughness={.7}/></mesh>
      <Html transform distanceFactor={7} position={[0,0,.05]}><img className="frame-photo" src={p.url||p.data} /></Html>
   </group>)}
   {beach&&<group position={[1.6,-.45,-.3]}><mesh rotation={[0,0,-.12]}><boxGeometry args={[1.8,.08,.65]}/><meshStandardMaterial color="#79533b"/></mesh><Text position={[0,.5,0]} fontSize={.2} color="#fff0d8" anchorX="center">BEACH CINEMA</Text></group>}
  </group>
  <Fireworks active={finale}/>
  <Sparkles count={scene==='finale'?240:130} scale={[13,7,12]} size={scene==='finale'?3.2:2} speed={.35} color="#ffd7a0"/>
 </group>
}
function WorldCanvas({scene='arrival',photos=[],interactive=true}) {
 const target = scene==='gallery'?[0,1.7,6]:scene==='beach'?[5,2,5]:scene==='finale'?[0,5,9]:[8,5,9];
 const [cameraReady,setCameraReady]=useState(false);
 return <Canvas camera={{position:[8,5,9],fov:43}} dpr={[1,1.5]} gl={{antialias:true,alpha:true,powerPreference:'high-performance'}}>
  <color attach="background" args={['#070b1b']}/><fog attach="fog" args={['#070b1b',13,30]}/>
  <ambientLight intensity={.9}/><directionalLight position={[4,9,5]} intensity={2.3} color="#ffe3bf"/><pointLight position={[-5,5,-4]} intensity={1.8} color="#737cff"/>
  <Stars radius={90} depth={50} count={2200} factor={3} saturation={.35} fade speed={.3}/>
  <IslandWorld scene={scene} photos={photos}/>
  {interactive&&<OrbitControls enablePan={false} minDistance={7} maxDistance={17} maxPolarAngle={Math.PI/2.03} minPolarAngle={.5} autoRotate autoRotateSpeed={.25}/>}
 </Canvas>
}
function App(){
 const [gift,setGift]=useState(emptyGift),[mode,setMode]=useState('create'),[recipient,setRecipient]=useState(null),[scene,setScene]=useState('arrival'),[link,setLink]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[copied,setCopied]=useState(false),[started,setStarted]=useState(false);
 const input=useRef(null);
 const update=(key,value)=>setGift(g=>({...g,[key]:value}));
 useEffect(()=>{const h=location.hash;if(h.startsWith('#gift=')){getGift(h.slice(6));}else if(h.startsWith('#local=')){try{setRecipient(JSON.parse(decodeURIComponent(escape(atob(h.slice(7))))));setMode('recipient');}catch{}}},[]);
 async function getGift(id){if(!supabase){setMessage('This gift needs its free database connection to load.');return;}const {data,error}=await supabase.from('gifts').select('payload').eq('id',id).single();if(error){setMessage('This gift could not be found.');return;}setRecipient(data.payload);setMode('recipient');}
 async function choosePhotos(files){const arr=Array.from(files).slice(0,15-gift.photos.length);const converted=await Promise.all(arr.map(file=>new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve({name:file.name,data:r.result});r.readAsDataURL(file)})));update('photos',[...gift.photos,...converted]);}
 async function publish(){
  if(!gift.from.trim()||!gift.to.trim()){setMessage('Please enter both names first.');return;}
  setBusy(true);setMessage('');
  try{
   const id=makeId();let payload={...gift};
   if(supabase){
    const photos=[];
    for(let i=0;i<gift.photos.length;i++){const p=gift.photos[i];if(p.url){photos.push(p);continue;}const blob=await(await fetch(p.data)).blob();const path=`${id}/${i}-${p.name.replace(/[^a-z0-9.-]/gi,'_')}`;const {error}=await supabase.storage.from('gift-photos').upload(path,blob,{upsert:true,contentType:blob.type});if(error)throw error;const {data}=supabase.storage.from('gift-photos').getPublicUrl(path);photos.push({name:p.name,url:data.publicUrl});}
    payload.photos=photos;const {error}=await supabase.from('gifts').insert({id,payload});if(error)throw error;
    const url=`${location.origin}${location.pathname}#gift=${id}`;setLink(url);setMessage('Your gift is published and ready to share.');
   }else{
    const small={...payload,photos:[]};const url=`${location.origin}${location.pathname}#local=${encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(small)))))}`;setLink(url);setMessage('Local preview link created. Connect Supabase for cross-device sharing and photo hosting.');
   }
  }catch(e){setMessage(e.message||'Could not publish your gift.');}
  setBusy(false);
 }
 async function copy(){try{await navigator.clipboard.writeText(link);setCopied(true);setTimeout(()=>setCopied(false),1600)}catch{setMessage('Copy unavailable. Long-press the link to copy it.');}}
 function preview(){setRecipient(gift);setMode('recipient');setScene('arrival');setStarted(false);}
 function begin(){setStarted(true);setScene('arrival');}
 const shown=recipient||gift;
 return <main>
  <header className="topbar"><a className="brand" href="#"><span className="brandmark"><Heart size={17}/></span> little island <small>GIFT STUDIO</small></a><span className="top-note"><i/> A WORLD MADE FOR TWO</span></header>
  {mode==='create'?<div className="page">
   <section className="hero"><div className="eyebrow"><SparkleIcon size={14}/> A PERSONAL GIFT, NOT JUST A LINK</div><h1>Make them a world<br/><em>of their own.</em></h1><p>Create a little 3D island filled with your photographs, a song and a message from the heart.</p><div className="hero-tags"><span>✧ Interactive 3D</span><span>✧ Personal memories</span><span>✧ Share by link</span></div></section>
   <section className="builder">
    <div className="editor card"><div className="card-head"><div><div className="eyebrow">THE DETAILS</div><h2>Make it yours</h2></div><span className="counter">01 — CREATE</span></div>
     <div className="two"><label>YOUR NAME<input value={gift.from} onChange={e=>update('from',e.target.value)} maxLength={36}/></label><label>THEIR NAME<input value={gift.to} onChange={e=>update('to',e.target.value)} maxLength={36}/></label></div>
     <label className="field">GIFT TITLE<input value={gift.title} onChange={e=>update('title',e.target.value)} maxLength={55}/></label>
     <label className="field">YOUR LETTER<textarea rows="4" maxLength={600} value={gift.message} onChange={e=>update('message',e.target.value)}/><small className="count">{gift.message.length}/600</small></label>
     <div className="label-line"><span>PHOTOGRAPHS</span><small>{gift.photos.length} of 15</small></div>
     <button className="drop" onClick={()=>input.current?.click()}><ImagePlus size={21}/><span><b>Add your memories</b><small>JPG, PNG or WEBP · up to 15 photos</small></span><b className="add">+</b></button>
     <input ref={input} hidden type="file" accept="image/*" multiple onChange={e=>choosePhotos(e.target.files)}/>
     {!!gift.photos.length&&<div className="thumbs">{gift.photos.map((p,i)=><div className="thumb" key={i}><img src={p.data||p.url}/><button onClick={()=>update('photos',gift.photos.filter((_,n)=>n!==i))}><Trash2 size={12}/></button></div>)}</div>}
     <label className="field">YOUTUBE MUSIC URL <small className="optional">OPTIONAL</small><input value={gift.musicUrl} onChange={e=>update('musicUrl',e.target.value)} placeholder="Paste a YouTube video link"/></label>
     <div className="buttons"><button className="secondary" onClick={preview}><Eye size={16}/> Preview gift</button><button className="primary" onClick={publish} disabled={busy}><WandSparkles size={16}/>{busy?'Publishing…':'Create share link'}</button></div>
     {message&&<p className="status">{message}</p>}
     {link&&<div className="share"><div><b>Your gift link is ready</b><small>{link}</small></div><button onClick={copy}>{copied?<Check size={15}/>:<Copy size={15}/>} {copied?'Copied':'Copy'}</button></div>}
     <p className="privacy">Photos are only uploaded when you publish. Public gift links can be viewed by anyone who has the link. Don't upload private or sensitive images.</p>
    </div>
    <div className="showcase card"><div className="preview-top"><span><i/> LIVE ISLAND PREVIEW</span><small>DRAG TO EXPLORE</small></div><div className="canvas-wrap"><WorldCanvas scene="arrival"/></div><div className="showcase-bottom"><span className="glow">✦</span><div><b>{gift.title||'Your little world'}</b><small>A small universe, made just for {gift.to||'someone special'}.</small></div></div></div>
   </section>
   <section className="steps"><div><span>01</span><b>Personalise</b><small>Add names, photos and your message.</small></div><div><span>02</span><b>Publish</b><small>Create a private-to-your-link gift page.</small></div><div><span>03</span><b>Surprise them</b><small>Send the link. They open it in a browser.</small></div></section>
  </div>:<div className="recipient">
   <button className="back" onClick={()=>{setMode('create');setRecipient(null);history.replaceState(null,'',location.pathname)}}><ArrowLeft size={16}/> Back to creator</button>
   {!started?<div className="welcome"><div className="eyebrow">A LITTLE WORLD IS WAITING</div><h1>{shown.to},<br/><em>{shown.from} made this for you.</em></h1><p>Take a breath. Put your phone on sound. Your little island is waiting.</p><button className="primary big" onClick={begin}><Play size={17} fill="currentColor"/> Enter your island</button></div>:<>
    <div className="scene-heading"><div className="eyebrow">{scene==='arrival'?'WELCOME TO YOUR ISLAND':scene==='gallery'?'YOUR MEMORIES':scene==='beach'?'A SONG FOR YOU':'HAPPY NEW YEAR'}</div><h1>{scene==='arrival'?shown.title:scene==='gallery'?'Moments worth keeping.':scene==='beach'?'Stay here a little longer.':'A new chapter, together.'}</h1></div>
    <div className="big-scene"><WorldCanvas scene={scene} photos={shown.photos||[]}/><div className="scene-caption">✧ DRAG TO EXPLORE THE ISLAND ✧</div></div>
    <div className="scene-controls">{['arrival','gallery','beach','finale'].map((s,i)=><button className={scene===s?'active':''} onClick={()=>setScene(s)} key={s}>{['Island','Memories','Beach','Fireworks'][i]}</button>)}</div>
    {scene==='gallery'&&<div className="photo-wall">{(shown.photos||[]).length?shown.photos.map((p,i)=><img key={i} src={p.url||p.data} alt={`Memory ${i+1}`}/>):<p>No photographs were added to this gift.</p>}</div>}
    {scene==='beach'&&<div className="beach-note"><Music2/><div><b>A song chosen for you</b><small>Tap below to listen. Your browser may ask you to allow playback.</small></div>{shown.musicUrl?<a href={shown.musicUrl} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Play song</a>:<span>No song added</span>}</div>}
    {scene==='finale'&&<div className="letter"><div className="eyebrow">A NOTE FROM {shown.from.toUpperCase()}</div><p>{shown.message}</p><div className="sign">With love, {shown.from} <Heart size={15} fill="currentColor"/></div></div>}
    <div className="nav-scenes"><button onClick={()=>setScene('arrival')}>Back to island</button><button className="primary" onClick={()=>setScene(scene==='arrival'?'gallery':scene==='gallery'?'beach':scene==='beach'?'finale':'arrival')}>{scene==='finale'?'Explore again':'Continue'} <ChevronRight size={16}/></button></div>
   </>}
  </div>}
  <footer>Little Island Studio <span>✦</span> Made for moments that matter</footer>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>);
