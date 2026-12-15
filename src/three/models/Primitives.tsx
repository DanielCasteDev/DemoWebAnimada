import { memo, useLayoutEffect, useRef } from 'react';
import { Color, Object3D, InstancedMesh } from 'three';
import type { ThreeEvent } from '@react-three/fiber';
import type { Vec3 } from '../../types';
export interface BoxSpec { p:Vec3; s:Vec3; c:string; id?:string; r?:Vec3 }
const obj=new Object3D(),color=new Color();
export const Boxes=memo(function Boxes({items,onSelect,onHover,emissive=false}:{items:BoxSpec[];onSelect?:(id:string)=>void;onHover?:(id:string|null)=>void;emissive?:boolean}){
 const ref=useRef<InstancedMesh>(null!);
 useLayoutEffect(()=>{const mesh=ref.current;items.forEach((b,i)=>{obj.position.set(...b.p);obj.scale.set(...b.s);obj.rotation.set(...(b.r??[0,0,0]));obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix);mesh.setColorAt(i,color.set(b.c));});mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;mesh.computeBoundingSphere();},[items]);
 const hit=(e:ThreeEvent<PointerEvent|MouseEvent>)=>e.instanceId===undefined?undefined:items[e.instanceId]?.id;
 return <instancedMesh ref={ref} args={[undefined,undefined,items.length]} castShadow receiveShadow onClick={e=>{const id=hit(e);if(id&&onSelect){e.stopPropagation();onSelect(id)}}} onPointerMove={e=>{const id=hit(e);if(id&&onHover){e.stopPropagation();onHover(id);document.body.style.cursor='pointer'}}} onPointerOut={()=>{onHover?.(null);document.body.style.cursor='auto'}}><boxGeometry/><meshStandardMaterial roughness={.72} metalness={.12} emissive={emissive?'#12273d':'#000000'} emissiveIntensity={.25}/></instancedMesh>
});
export function Box({p,s,c,metal=.1}:{p:Vec3;s:Vec3;c:string;metal?:number}){return <mesh position={p} castShadow receiveShadow><boxGeometry args={s}/><meshStandardMaterial color={c} metalness={metal} roughness={.57}/></mesh>}
export function Cylinder({p,r,h,c,rotation}:{p:Vec3;r:number;h:number;c:string;rotation?:Vec3}){return <mesh position={p} rotation={rotation} castShadow><cylinderGeometry args={[r,r,h,12]}/><meshStandardMaterial color={c} roughness={.48} metalness={.35}/></mesh>}
export function Pallet({position=[0,0,0],load=true}:{position?:Vec3;load?:boolean}){return <group position={position}>{[-.7,0,.7].map(x=><Box key={x} p={[x,.13,0]} s={[.2,.26,1.7]} c="#82613c"/>)}{[-.65,-.32,0,.32,.65].map(z=><Box key={z} p={[0,.3,z]} s={[1.8,.12,.26]} c="#b38b56"/>)}{load&&<><Box p={[0,.95,0]} s={[1.65,1.15,1.45]} c="#b69160"/><Box p={[0,1.535,0]} s={[.15,.014,1.46]} c="#d7bd83"/><Box p={[0,1,.731]} s={[.5,.28,.012]} c="#e6e3d3"/>{[-.14,-.08,-.02,.04,.12].map(x=><Box key={x} p={[x,.97,.741]} s={[.023,.13,.012]} c="#263341"/>)}</>}</group>}
