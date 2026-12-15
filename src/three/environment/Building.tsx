import { useMemo } from 'react';
import { Html } from '@react-three/drei';
import { Boxes, Box, Cylinder, Pallet } from '../models/Primitives';
import type { BoxSpec } from '../models/Primitives';
import { zones, aisleX } from '../../constants/warehouse';
import { useWarehouse } from '../../store/useWarehouse';
import { used } from '../../services/inventory';
export default function Building(){
 const labels=useWarehouse(s=>s.labels),focus=useWarehouse(s=>s.focus),inventory=useWarehouse(s=>s.data.inventory);
 const structure=useMemo(()=>{const out:BoxSpec[]=[];const add=(p:BoxSpec['p'],s:BoxSpec['s'],c:string)=>out.push({p,s,c});
 add([0,-.55,0],[81,.9,61],'#273848');add([0,-1.2,0],[84,.4,64],'#14212f');add([0,2.5,-30],[80,5,.4],'#657684');add([-40,.65,0],[.4,1.3,60],'#566574');add([40,.65,0],[.4,1.3,60],'#566574');
 for(let x=-40;x<=40;x+=10){add([x,3.25,-29.8],[.48,6.5,.6],'#85949d');add([x,6.5,-29.8],[1,.25,1],'#bac0bf');}
 for(let x=-36;x<=36;x+=6)for(let z=-27;z<=27;z+=6){add([x,0,z],[.025,.012,5.95],'#344654');add([x,0,z],[5.95,.012,.025],'#344654');}
 for(let x=-38;x<39;x+=3){add([x,.025,12.9],[1.7,.035,.13],'#e6b934');add([x,.025,19.1],[1.7,.035,.13],'#e6b934');}
 aisleX.forEach(x=>{for(let z=-26;z<11;z+=3){add([x-1.1,.025,z],[.1,.035,1.4],'#d8b64a');add([x+1.1,.025,z],[.1,.035,1.4],'#d8b64a')}});
 zones.forEach(zone=>{const [x,,z]=zone.position,[w,d]=zone.size;add([x,.012,z],[w,.018,d],zone.type==='produccion'?'#224347':zone.type==='recepcion'?'#213e54':zone.type==='staging'?'#35324b':'#453a30');for(const sign of [-1,1]){add([x+sign*w/2,.05,z],[.1,.07,d],zone.color);add([x,.05,z+sign*d/2],[w,.07,.1],zone.color)}});
 for(const z of [-20,-6,8]){for(const x of [-40,40]){add([x,2,z],[.5,4,6],'#152635');for(let h=.3;h<4;h+=.4)add([x-.3,h,z],[.08,.04,5.7],'#76868e');add([x,4.2,z],[.7,.3,6.6],'#a9b6ba');add([x,4.1,z-2.5],[.8,.2,.4],'#38bdf8');add([x+(x<0?-3:3),-.15,z],[6,.25,6],'#3e4d58');}}
 for(const x of [-44,44])for(let z=-27;z<28;z+=4)add([x,.01,z],[.13,.03,2],'#d8b64a');
 return out},[]);
 return <group><mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.5,0]} receiveShadow><planeGeometry args={[240,200]}/><meshStandardMaterial color="#101c2a" roughness={1}/></mesh><Boxes items={structure}/>
 {labels&&zones.map(z=><Html key={z.id} position={[z.position[0],3.3,z.position[2]-z.size[1]/2+.5]} center zIndexRange={[15,0]}><button className="zone-tag" style={{'--zone':z.color} as React.CSSProperties} onClick={()=>focus(z.id)}><i/>{z.id}<small>{used({...useWarehouse.getState().data,inventory},z.id).toLocaleString('es-MX')} ud</small></button></Html>)}
 {labels&&aisleX.map((x,i)=><Html key={i} position={[x,0,11.8]} center zIndexRange={[12,0]}><span className="aisle-tag">PASILLO {'ABCD'[i]}</span></Html>)}
 {[-32,-13,8,31].map((x,i)=><group key={i} position={[x,.045,16]}><mesh rotation={[-Math.PI/2,0,Math.PI/2]}><coneGeometry args={[.5,1.4,3]}/><meshBasicMaterial color="#afc1c7"/></mesh></group>)}
 {zones.filter(z=>z.type==='recepcion'||z.type==='staging').map((z,i)=>{const quantity=used({...useWarehouse.getState().data,inventory},z.id);return <group key={z.id} onClick={e=>{e.stopPropagation();focus(z.id)}}>{Array.from({length:Math.min(4,Math.ceil(quantity/500))},(_,j)=><Pallet key={j} position={[z.position[0]+(j%2?2.8:-2.8),0,z.position[2]+(j<2?-1.5:1.5)]}/>)}{quantity>0&&<Cylinder p={[z.position[0]+4,1,z.position[2]+3]} r={.55} h={1.8} c={i%2?'#4a8090':'#559a7d'}/>}</group>})}
 </group>
}
