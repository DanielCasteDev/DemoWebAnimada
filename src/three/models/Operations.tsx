import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import { Box, Cylinder, Pallet } from './Primitives';
import { useWarehouse } from '../../store/useWarehouse';
import type { Vec3 } from '../../types';
export function Worker({position,phase=0}:{position:Vec3;phase?:number}){
 const ref=useRef<Group>(null!);const clock=useRef(phase);
 useFrame((_,dt)=>{const s=useWarehouse.getState();if(s.running&&s.animations){clock.current+=dt*s.speed;ref.current.rotation.y=Math.sin(clock.current*.5)*.35;}});
 return <group ref={ref} position={position}><Box p={[-.19,.5,0]} s={[.24,.85,.28]} c="#243e67"/><Box p={[.19,.5,0]} s={[.24,.85,.28]} c="#243e67"/><Box p={[-.19,.08,.12]} s={[.3,.17,.5]} c="#172331"/><Box p={[.19,.08,.12]} s={[.3,.17,.5]} c="#172331"/><Box p={[0,1.27,0]} s={[.65,.73,.35]} c="#d3df32"/><Box p={[0,1.3,.18]} s={[.69,.09,.03]} c="#e0e9d9"/><Box p={[-.43,1.2,.15]} s={[.17,.6,.2]} c="#dfa477"/><Box p={[.43,1.2,.15]} s={[.17,.6,.2]} c="#dfa477"/><Cylinder p={[0,1.91,0]} r={.23} h={.4} c="#c7926c"/><Cylinder p={[0,2.15,0]} r={.32} h={.18} c="#f9cd36"/></group>
}
function Conveyor({position}:{position:Vec3}){
 const ref=useRef<Group>(null!),time=useRef(0);
 useFrame((_,dt)=>{const s=useWarehouse.getState();if(s.running&&s.animations){time.current+=dt*s.speed;ref.current.position.x=(time.current*.9)%5-2.5;}});
 return <group position={position}><Box p={[0,.9,0]} s={[7,.25,1.8]} c="#273b49"/>{[-2.8,2.8].map(x=><Box key={x} p={[x,.4,0]} s={[.15,.8,1.6]} c="#536b78"/>)}{Array.from({length:20},(_,i)=><Cylinder key={i} p={[-3.3+i*.35,1.08,0]} r={.1} h={1.6} c="#8a9ba3" rotation={[Math.PI/2,0,0]}/>)}<group ref={ref}><Box p={[0,1.56,0]} s={[.85,.8,1.2]} c="#bb9666"/><Box p={[0,1.97,0]} s={[.14,.02,1.2]} c="#e2cc96"/></group></group>
}
export default function Operations(){return <group>
 {[-28,-9,10].map((x,i)=><group key={x} position={[x,0,24]}><Box p={[-4,1.8,0]} s={[3.4,3.6,3.3]} c={i===1?'#638c89':'#5f7989'}/><Box p={[-4,3.8,0]} s={[3.7,.35,3.5]} c="#8eacac"/><Box p={[-2.25,2.3,0]} s={[.1,1.6,1.8]} c="#12333e"/><Box p={[-2.16,2.5,0]} s={[.06,.5,.8]} c="#36b8b2"/><Cylinder p={[-4,4.5,0]} r={.72} h={1.3} c="#829b9d"/><Conveyor position={[1,.1,0]}/>{[-1,1].map((n,j)=><Cylinder key={n} p={[n*1.5,.9,3]} r={.6} h={1.7} c={['#3c876f','#3b789b','#b77242'][(i+j)%3]}/>)}<Cylinder p={[-6,2.1,0]} r={1.2} h={4} c="#9bacad"/></group>)}
 <Pallet position={[30,0,23]}/><Pallet position={[35,0,25]}/><Pallet position={[30,0,26]}/>
 {[7,14].flatMap(z=>[27,35].map((x,i)=><group key={`${x}${z}`} position={[x,0,z]}><Box p={[0,1.5,0]} s={[4,.18,2.6]} c="#8b9c9f"/>{[-1.6,1.6].map(a=><Box key={a} p={[a,.7,0]} s={[.15,1.4,2.2]} c="#425d6f"/>)}<Box p={[-.8,1.95,0]} s={[1.2,.8,1.1]} c="#ba9361"/><Box p={[-.8,2.36,0]} s={[.13,.02,1.1]} c="#e4c78b"/><Cylinder p={[1,1.95,0]} r={.4} h={.8} c="#d1d9d4"/><Box p={[0,2.1,-1]} s={[.8,.65,.15]} c="#18384a"/><Worker position={[0,0,2]} phase={i}/></group>))}
 <Worker position={[-29,0,-17]}/><Worker position={[-35,0,10]} phase={1}/><Worker position={[29,0,-19]} phase={2}/><Worker position={[-4,0,27]} phase={3}/>
 </group>}
