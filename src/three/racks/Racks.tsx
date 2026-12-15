import { useMemo, useState } from 'react';
import { Html } from '@react-three/drei';
import { Boxes } from '../models/Primitives';
import type { BoxSpec } from '../models/Primitives';
import { useWarehouse } from '../../store/useWarehouse';
import { used } from '../../services/inventory';
import type { Location, ViewMode } from '../../types';
export function locationColor(loc:Location,qty:number,mode:ViewMode,age:number,base:string){
 if(loc.state==='bloqueada')return '#a855f7';
 if(mode==='normal'||mode==='flujo')return base;
 if(!qty)return '#435368';
 if(mode==='antiguedad')return age<30?'#22c55e':age<=60?'#facc15':age<=90?'#f97316':'#ef4444';
 if(mode==='disponibilidad')return loc.state==='reservada'?'#38bdf8':qty>=loc.capacity?'#ef4444':'#22c55e';
 const p=qty/loc.capacity;return p<=.5?'#22c55e':p<=.75?'#facc15':p<=.9?'#f97316':'#ef4444';
}
export default function Racks(){
 const data=useWarehouse(s=>s.data),selected=useWarehouse(s=>s.selected),mode=useWarehouse(s=>s.mode),query=useWarehouse(s=>s.query),focus=useWarehouse(s=>s.focus);
 const [hover,setHover]=useState<string|null>(null);
 const frame=useMemo(()=>{const out:BoxSpec[]=[];data.locations.filter(l=>l.zone==='almacenamiento'&&l.level===1).forEach(l=>{const [x,,z]=l.position;for(const dx of [-.95,.95])for(const dz of [-1.78,1.78])out.push({p:[x+dx,3.5,z+dz],s:[.13,7,.13],c:'#275376',id:l.id});for(const y of [.35,2.5,4.65,6.8])for(const dx of [-.98,.98])out.push({p:[x+dx,y,z],s:[.11,.18,3.6],c:'#ee7938',id:l.id});for(const y of [.35,2.5,4.65])out.push({p:[x,y,z],s:[1.98,.09,3.6],c:'#526777',id:l.id});for(const dz of [-1.78,1.78])out.push({p:[x,3.6,z+dz],s:[2,.08,.07],r:[0,0,.7],c:'#6686a0',id:l.id});});return out},[data.locations]);
 const {cargo,pads}=useMemo(()=>{const cargo:BoxSpec[]=[],pads:BoxSpec[]=[];const q=query.toLowerCase().trim();
 data.locations.filter(l=>l.zone==='almacenamiento').forEach(l=>{const [x,y,z]=l.position,items=data.inventory.filter(i=>i.locationId===l.id),it=items[0],p=data.products.find(p=>p.id===it?.productId),batch=data.batches.find(b=>b.id===it?.batchId),qty=used(data,l.id),age=batch?Math.floor((Date.now()-new Date(batch.receivedAt).getTime())/86400000):0;const match=!q||[l.id,p?.id,p?.name,p?.barcode,it?.batchId].some(v=>v?.toLowerCase().includes(q));const active=l.id===selected||l.id===hover;const c=active?'#58d8ff':!match?'#2c3b49':locationColor(l,qty,mode,age,p?.color??'#65707a');
 pads.push({p:[x,y-.05,z],s:[1.87,.13,3.35],c:active?'#38bdf8':!qty?locationColor(l,0,mode,0,'#354a59'):'#786142',id:l.id});
 if(qty){for(let n=0;n<3;n++){const zz=z+(n-1)*.99,h=.65+((l.rack+n)%3)*.26;cargo.push({p:[x,y+h/2+.12,zz],s:[1.65,h,.89],c,id:l.id});cargo.push({p:[x,y+h+.13,zz],s:[.14,.018,.9],c:match?'#d4bd87':'#39464f',id:l.id});cargo.push({p:[x+.834,y+h*.55,zz+.15],s:[.014,.24,.35],c:match?'#e6e5d8':'#3c4951',id:l.id});for(let b=0;b<4;b++)cargo.push({p:[x+.844,y+h*.55,zz+.04+b*.055],s:[.015,.13,b%2?.015:.025],c:'#283542',id:l.id});}
 for(const dx of [-.6,.6])cargo.push({p:[x+dx,y+.05,z],s:[.14,.12,3.18],c:'#9d7b4f',id:l.id});}
 });return {cargo,pads}},[data,mode,selected,hover,query]);
 const hl=data.locations.find(l=>l.id===(hover??selected));const it=data.inventory.find(i=>i.locationId===hl?.id);
 return <group><Boxes items={frame} onSelect={focus}/><Boxes items={pads} onSelect={focus} onHover={setHover} emissive/><Boxes items={cargo} onSelect={focus} onHover={setHover}/>{hl&&<Html position={[hl.position[0],hl.position[1]+2,hl.position[2]]} center zIndexRange={[30,0]} style={{pointerEvents:'none'}}><div className="object-tooltip"><b>{hl.id}</b><span>{it?.productId??'Ubicación disponible'}</span><small>{used(data,hl.id).toLocaleString('es-MX')} / {hl.capacity.toLocaleString('es-MX')} ud</small></div></Html>}</group>
}
