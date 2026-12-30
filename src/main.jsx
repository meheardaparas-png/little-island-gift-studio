import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars, Text, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { createClient } from '@supabase/supabase-js';
import { gsap } from 'gsap';
import { Heart, ImagePlus, Music2, Sparkles as SparkleIcon, Share2, Eye, ArrowLeft, Volume2, WandSparkles, Copy, Check, ExternalLink } from 'lucide-react';
import '../style.css';

const supabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
  ? createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY) : null;

const defaultGift = { from:'Your name', to:'Someone special', message:'Every moment with you feels like magic. Here is to another beautiful year together.', photos:[], musicUrl:'', theme:'midnight' };
const uid = () => Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-4);

function Island() {
  const group = useRef();
  const water = useRef();
  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.035;
    if (water.current) { water.current.material.opacity = 0.48 + Math.sin(state.clock.elapsedTime * 1.2) * 0.05; }
  });
  return <group ref={group}>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.1,0]}><circleGeometry args={[5.7,96]}/><meshStandardMaterial color="#163d51" roughness={0.28} metalness={0.2}/></mesh>
    <mesh position={[0,-1.28,0]} scale={[5.3,.18,3.5]}><sphereGeometry args={[1,64,32]}/><meshStandardMaterial color="#d8b779" roughness={1}/></mesh>
    <mesh position={[0,-1.38,0]} scale={[6,.09,4]}><sphereGeometry args={[1,64,32]}/><meshStandardMaterial ref={water} color="#14546a" transparent opacity={.5} roughness={.22}/></mesh>
    <mesh position={[0,-.8,0]} scale={[2.7,.5,1.7]}><sphereGeometry args={[1,48,24]}/><meshStandardMaterial color="#214b3d" roughness={1}/></mesh>
    {Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2; const x=Math.cos(a)*2.6,z=Math.sin(a)*1.65; return <group key={i} position={[x,-.35,z]} rotation={[0,-a,0]}>
      <mesh position={[0,.7,0]}><cylinderGeometry args={[.09,.14,1.5,8]}/><meshStandardMaterial color="#73513a"/></mesh>
      <mesh position={[0,1.45,0]}><coneGeometry args={[.62,1.6,8]}/><meshStandardMaterial color={i%3===0?'#1e6957':'#28765c'} roughness={1}/></mesh>
      <pointLight position={[.3,.45,.2]} color="#ffb85e" intensity={1.1} distance={3}/>
      <mesh position={[.3,.45,.2]}><sphereGeometry args={[.09,12,12]}/><meshBasicMaterial color="#ffd28a"/></mesh>
    </group>})}
    <mesh position={[0,-.35,2.15]} rotation={[-Math.PI/2,0,0]}><boxGeometry args={[1.2,2.2,.12]}/><meshStandardMaterial color="#9a7048"/></mesh>
    <mesh position={[0,-.2,2.15]}><torusGeometry args={[.8,.08,12,48,Math.PI]}/><meshStandardMaterial color="#d6aa70" metalness={.5}/></mesh>
    <mesh position={[-.8,-.65,-.4]}><cylinderGeometry args={[.42,.5,.22,32]}/><meshStandardMaterial color="#3b2923"/></mesh>
    <mesh position={[-.8,-.35,-.4]}><coneGeometry args={[.2,.65,12]}/><meshBasicMaterial color="#ff9b3d"/></mesh>
    <pointLight position={[-.8,.1,-.4]} color="#ff8b36" intensity={2.4} distance={4}/>
  </group>;
}
function Scene({recipient=false}) {
  return <div className="scene"><Canvas camera={{position:[8,5,9],fov:42}} dpr={[1,1.7]} gl={{antialias:true,alpha:true}}>
    <color attach="background" args={['#080d20']}/><fog attach="fog" args={['#080d20',12,28]}/>
    <ambientLight intensity={1.0}/><directionalLight position={[4,8,5]} intensity={2.1} color="#ffe1b2"/><pointLight position={[-5,4,-3]} intensity={1.4} color="#687cff"/>
    <Stars radius={90} depth={45} count={2200} factor={3} saturation={.3} fade speed={.35}/>
    <Float speed={1.2} rotationIntensity={.08} floatIntensity={.2}><Island/></Float>
    <Sparkles count={130} scale={[12,5,10]} size={2.5} speed={.3} color="#ffd9a1"/>
    <OrbitControls enablePan={false} minDistance={7} maxDistance={18} maxPolarAngle={Math.PI/2.05} minPolarAngle={.55} autoRotate autoRotateSpeed={.35}/>
  </Canvas><div className="scene-hint">DRAG TO EXPLORE · A LITTLE WORLD MADE FOR TWO</div></div>;
}

function App(){
 const [gift,setGift]=useState(defaultGift), [view,setView]=useState('creator'), [saved,setSaved]=useState(null), [busy,setBusy]=useState(false), [notice,setNotice]=useState(''), [step,setStep]=useState(0);
 const [recipientGift,setRecipientGift]=useState(null);
 const fileRef=useRef(null), audioRef=useRef(null);
 const idFromUrl=window.location.hash.startsWith('#gift=')?window.location.hash.slice(6):null;
 useEffect(()=>{ if(idFromUrl){loadGift(idFromUrl);} },[]);
 async function loadGift(id){
   if(!supabase){setNotice('This link needs the creator’s Supabase setup. Configure the free backend to enable cross-device links.');return;}
   const {data,error}=await supabase.from('gifts').select('payload').eq('id',id).single();
   if(error){setNotice('Could not load this gift. The link may be invalid.');return;}
   setRecipientGift(data.payload);setView('recipient');
 }
 const update=(k,v)=>setGift(g=>({...g,[k]:v}));
 async function addPhotos(files){
   const chosen=Array.from(files).slice(0,15-gift.photos.length);
   const rows=await Promise.all(chosen.map(file=>new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve({name:file.name,data:r.result});r.onerror=reject;r.readAsDataURL(file)})));
   update('photos',[...gift.photos,...rows]);
 }
 async function publish(){
   setBusy(true);setNotice('');
   try{
    const id=uid(); let payload={...gift};
    if(supabase){
      const uploaded=[];
      for(let i=0;i<gift.photos.length;i++){
       const p=gift.photos[i]; if(!p.data.startsWith('data:')){uploaded.push(p);continue;}
       const blob=await (await fetch(p.data)).blob(); const path=`${id}/${i}-${p.name.replace(/[^a-z0-9.-]/gi,'_')}`;
       const {error}=await supabase.storage.from('gift-photos').upload(path,blob,{upsert:true,contentType:blob.type});
       if(error) throw error;
       const {data}=supabase.storage.from('gift-photos').getPublicUrl(path); uploaded.push({name:p.name,url:data.publicUrl});
      }
      payload.photos=uploaded;
      const {error}=await supabase.from('gifts').insert({id,payload}); if(error)throw error;
      const link=`${location.origin}${location.pathname}#gift=${id}`;
      setSaved(link);setNotice('Your gift link is ready.'); 
    } else {
      // Offline fallback: share a local preview link with text only; photo files cannot be hosted without a backend.
      const compact={...gift,photos:[]};
      const link=`${location.origin}${location.pathname}#preview=${encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(compact)))))}`;
      setSaved(link);setNotice('Preview link created on this browser. Add Supabase for permanent links and photo sharing.');
    }
   }catch(e){setNotice(e.message||'Something went wrong while publishing.');}
   setBusy(false);
 }
 useEffect(()=>{const h=window.location.hash;if(h.startsWith('#preview=')){try{const p=JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(h.slice(9))))));setRecipientGift(p);setView('recipient')}catch{}}},[]);
 const shown=recipientGift||gift;
 const [copied,setCopied]=useState(false);
 async function copy(){if(!saved)return;await navigator.clipboard.writeText(saved);setCopied(true);setTimeout(()=>setCopied(false),1800)}
 function preview(){setRecipientGift(gift);setView('recipient');}
 return <main>
  <header className="topbar"><a className="brand" href="#"><span className="brandmark"><Heart size={17}/></span> little island <span className="brandtag">GIFT STUDIO</span></a><span className="top-note"><span className="live-dot"/> FREE CREATOR</span></header>
  {view==='creator'?<div className="layout">
   <section className="intro"><div className="eyebrow"><SparkleIcon size={14}/> MAKE A MOMENT THEY'LL KEEP</div><h1>A little world,<br/><em>made for two.</em></h1><p>Build a tiny 3D island filled with your favourite memories, a song, and words only they need to hear.</p><div className="feature-row"><span>✦ 3D island</span><span>✦ Your photos</span><span>✦ Your message</span></div></section>
   <section className="creator-grid"><div className="form-panel">
    <div className="panel-head"><div><div className="eyebrow">YOUR GIFT</div><h2>Make it personal</h2></div><span className="step">01 / 03</span></div>
    <div className="field-row"><label>FROM<input value={gift.from} onChange={e=>update('from',e.target.value)} maxLength="32" placeholder="Your name"/></label><label>TO<input value={gift.to} onChange={e=>update('to',e.target.value)} maxLength="32" placeholder="Their name"/></label></div>
    <label className="field">YOUR MESSAGE<textarea value={gift.message} onChange={e=>update('message',e.target.value)} maxLength="500" rows="4"/></label>
    <div className="field-label"><span>YOUR MEMORIES</span><small>{gift.photos.length}/15 photos</small></div>
    <button className="upload" onClick={()=>fileRef.current?.click()}><ImagePlus size={20}/><span><b>Add photographs</b><small>Choose up to 15 images · JPG, PNG, WEBP</small></span><span className="plus">+</span></button>
    <input ref={fileRef} hidden type="file" accept="image/*" multiple onChange={e=>addPhotos(e.target.files)}/>
    {gift.photos.length>0&&<div className="thumbs">{gift.photos.map((p,i)=><div className="thumb" key={i}><img src={p.data||p.url}/><button onClick={()=>update('photos',gift.photos.filter((_,j)=>j!==i))}>×</button></div>)}</div>}
    <label className="field">YOUTUBE MUSIC LINK <span className="optional">OPTIONAL</span><input value={gift.musicUrl} onChange={e=>update('musicUrl',e.target.value)} placeholder="https://www.youtube.com/watch?v=..."/></label>
    <div className="actions"><button className="secondary" onClick={preview}><Eye size={16}/> Preview island</button><button className="primary" onClick={publish} disabled={busy}><WandSparkles size={16}/>{busy?'Creating…':'Create my gift'}</button></div>
    {notice&&<p className="notice">{notice}</p>}
    {saved&&<div className="sharebox"><div><b>Your gift link</b><small>Copy and send it to someone special.</small></div><button onClick={copy}>{copied?<Check size={16}/>:<Copy size={16}/>} {copied?'Copied':'Copy link'}</button></div>}
    <p className="fineprint">Your photos stay in this browser until you publish. Permanent sharing requires the free Supabase connection described in the setup guide.</p>
   </div><div className="preview-panel"><div className="preview-label"><span className="live-dot"/> LIVE 3D PREVIEW</div><Scene/><div className="preview-caption"><span>✧</span><div><b>Your own little island</b><small>Drag to look around · Preview is interactive</small></div></div></div></section>
  </div>:<div className="recipient">
   <button className="back" onClick={()=>{setView('creator');setRecipientGift(null);history.replaceState(null,'',location.pathname)}}><ArrowLeft size={16}/> Back to studio</button>
   <div className="recipient-title"><div className="eyebrow">A LITTLE SOMETHING FOR YOU</div><h1>For <em>{shown.to}</em></h1><p>Made with love by {shown.from}</p></div>
   <div className="recipient-scene"><Scene recipient/></div>
   <div className="letter"><div className="eyebrow">A NOTE FROM {shown.from.toUpperCase()}</div><p>{shown.message}</p><div className="signature">Always yours <Heart size={16} fill="currentColor"/></div></div>
   {shown.photos?.length>0&&<section className="memory"><div className="eyebrow">OUR LITTLE MEMORIES</div><h2>Moments worth keeping.</h2><div className="memory-grid">{shown.photos.map((p,i)=><img key={i} src={p.url||p.data} alt={`Memory ${i+1}`}/>)}</div></section>}
   {shown.musicUrl&&<div className="music-card"><Music2/><div><b>A song for you</b><small>Open your chosen song</small></div><a href={shown.musicUrl} target="_blank" rel="noreferrer"><ExternalLink size={16}/></a></div>}
   <div className="endline">MADE WITH A LITTLE EXTRA LOVE ✦</div>
  </div>}
  <footer>Little Island Studio <span>·</span> Made for moments that matter</footer>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>);