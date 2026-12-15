import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group, Vector3 } from 'three';
import { Box, Cylinder, Pallet } from '../models/Primitives';
import { useWarehouse } from '../../store/useWarehouse';
import type { Vec3 } from '../../types';
function Wheel({position}:{position:Vec3}){const spin=useRef<Group>(null!);useFrame((_,dt)=>{const s=useWarehouse.getState();if(s.running&&s.animations)spin.current.rotation.y+=Math.min(dt,.06)*s.speed*5});return <group position={position} rotation={[0,0,Math.PI/2]}><group ref={spin}><Cylinder p={[0,0,0]} r={.44} h={.28} c="#14202a"/><Box p={[0,.15,0]} s={[.57,.03,.08]} c="#67757b"/></group></group>}
// Navigation lanes sit between rack pairs and join the clear cross-aisle at z=16.
export function routeFor(from:Vec3,to:Vec3):Vec3[]{
 const lane=(p:Vec3)=>p[0]<-25?-24:p[0]>24?24:[-19,-7,5,17].reduce((a,b)=>Math.abs(b-p[0])<Math.abs(a-p[0])?b:a);
 const a=lane(from),b=lane(to);return [[a,0,from[2]],[a,0,16],[b,0,16],[b,0,to[2]]];
}
function Forklift({index}:{index:number}){
 const ref=useRef<Group>(null!),fork=useRef<Group>(null!),clock=useRef(index*2),target=useRef(1),seen=useRef(''),wait=useRef(0);
 const routes=useRef<Vec3[]>(routeFor([[-32,-19,-7,5,17][index],0,-20+index*4],[[17,5,-7,-19,-32][index],0,-10]));
 const carrying=useRef(index%2===0);
 const position=useRef(new Vector3(...routes.current[0]));
 useFrame((_,dt)=>{const s=useWarehouse.getState();if(!s.running||!s.animations)return;const delta=Math.min(dt,.06)*s.speed;clock.current+=delta;
 const m=s.data.movements[0];if(m&&m.id!==seen.current&&Date.now()-new Date(m.date).getTime()<18000&&Math.abs(m.id.charCodeAt(0)+m.quantity)%5===index){seen.current=m.id;const from=s.data.locations.find(l=>l.id===m.from)?.position??[-32,0,-20] as Vec3,to=s.data.locations.find(l=>l.id===m.to)?.position??[31,0,-20] as Vec3;const newRoute=routeFor(from,to);routes.current=[...routeFor([position.current.x,0,position.current.z],from),...newRoute];target.current=1;carrying.current=true;}
 if(wait.current>0){wait.current-=delta;fork.current.position.y=.25+Math.sin(Math.max(0,wait.current)/2*Math.PI)*1.5;return;}
 const point=routes.current[target.current],v=new Vector3(...point),distance=position.current.distanceTo(v);
 if(distance<.15){target.current++;if(target.current>=routes.current.length){target.current=0;routes.current.reverse();carrying.current=!carrying.current;wait.current=2;}return;}
 const dir=v.sub(position.current).normalize();position.current.addScaledVector(dir,Math.min(distance,delta*3));ref.current.position.copy(position.current);ref.current.rotation.y=Math.atan2(dir.x,dir.z);fork.current.visible=carrying.current;
 });
 return <group ref={ref} position={[position.current.x,0,position.current.z]} scale={.86}><Box p={[0,.8,0]} s={[1.7,1.2,2.4]} c="#efbb24"/><Box p={[0,.8,-1.15]} s={[1.75,1.1,.45]} c="#e0a719"/><Box p={[0,1.45,-.3]} s={[1.15,.3,1]} c="#1e2c37"/><Box p={[0,1.8,-.7]} s={[1.15,.7,.2]} c="#1e2c37"/>{[-.75,.75].flatMap(x=>[-.9,.9].map(z=><Box key={`${x}${z}`} p={[x,2.1,z]} s={[.1,2.1,.1]} c="#26353e"/>))}<Box p={[0,3.2,0]} s={[1.85,.16,2.3]} c="#e9b82a"/>{[-.5,.5].map(x=><Box key={x} p={[x,1.9,1.35]} s={[.16,3.5,.22]} c="#384958"/>)}<Box p={[0,1.9,1.5]} s={[1.3,.14,.18]} c="#809199"/><Cylinder p={[0,2,.6]} r={.32} h={.09} c="#17252f" rotation={[Math.PI/3,0,0]}/>{[-.9,.9].flatMap(x=>[-.8,.8].map(z=><Wheel key={`${x}${z}`} position={[x,.45,z]}/>))}<group ref={fork}>{[-.55,.55].map(x=><Box key={x} p={[x,.4,2.2]} s={[.18,.13,1.8]} c="#8b9da3"/>)}<Pallet position={[0,.4,2.1]}/></group><Cylinder p={[0,3.4,-.6]} r={.15} h={.25} c="#ff9f1c"/></group>
}
function Truck({index}:{index:number}){const ref=useRef<Group>(null!),t=useRef(index*2);useFrame((_,dt)=>{const s=useWarehouse.getState();if(s.running&&s.animations){t.current+=dt*s.speed;ref.current.position.x=(index===2?49:-49)+Math.sin(t.current*.07)*2;}});return <group ref={ref} position={[index===2?49:-49,0,index===0?-20:index===1?8:-15]} rotation={[0,index===2?-Math.PI/2:Math.PI/2,0]}><Box p={[0,1.8,0]} s={[3.8,3.2,8.5]} c="#b6c7d0"/><Box p={[0,.6,.8]} s={[3.5,.4,12]} c="#243846"/>{[-1.8,1.8].map(x=><Box key={x} p={[x,2.2,0]} s={[.04,.3,8.2]} c="#3ca6c3"/>)}<Box p={[0,1.8,5.8]} s={[3.6,3,3.1]} c={index===2?'#617cba':'#dce6e4'}/><Box p={[0,2.4,7.37]} s={[3.1,1,.04]} c="#18394b"/><Box p={[0,.7,7.5]} s={[3.8,.3,.3]} c="#708696"/>{[-1.8,1.8].flatMap(x=>[-2.8,-1.2,5.8].map(z=><Cylinder key={`${x}${z}`} p={[x,.65,z]} r={.65} h={.45} c="#14202a" rotation={[0,0,Math.PI/2]}/>))}</group>}
export default function Vehicles(){return <group>{Array.from({length:5},(_,i)=><Forklift key={i} index={i}/>)}{[0,1,2].map(i=><Truck key={i} index={i}/>)}</group>}
