import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Vector3, OrthographicCamera } from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useWarehouse } from '../../store/useWarehouse';
export default function CameraRig(){
 const controls=useRef<OrbitControlsImpl>(null!);const {camera,size}=useThree();const request=useWarehouse(s=>s.camera);const dest=useRef({p:new Vector3(35,115,45),target:new Vector3(0,0,0),zoom:7});const moving=useRef(true);
 useEffect(()=>{const target=new Vector3(...(request.target??[0,0,0]));const pos=request.view==='aerea'?new Vector3(0,140,.01):request.view==='frontal'?new Vector3(8,35,110):request.view==='detalle'?target.clone().add(new Vector3(17,25,24)):new Vector3(35,115,45);dest.current={p:pos,target,zoom:request.view==='detalle'?Math.min(size.width/42,size.height/34):Math.min(size.width/119,size.height/78)};moving.current=true},[request,size]);
 useFrame((_,dt)=>{if(!moving.current||!controls.current)return;const k=1-Math.exp(-dt*4);camera.position.lerp(dest.current.p,k);controls.current.target.lerp(dest.current.target,k);const cam=camera as OrthographicCamera;cam.zoom+=(dest.current.zoom-cam.zoom)*k;cam.updateProjectionMatrix();controls.current.update();if(camera.position.distanceTo(dest.current.p)<.05)moving.current=false;});
 return <OrbitControls ref={controls} makeDefault enableDamping dampingFactor={.08} minZoom={3} maxZoom={60} maxPolarAngle={Math.PI/2-.04} onStart={()=>{moving.current=false}} target={[0,0,0]}/>;
}
