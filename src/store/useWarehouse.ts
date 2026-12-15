import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { seedData } from '../mocks/seed';
import { applyMovement } from '../services/inventory';
import type { InventoryData, MovementInput, ViewMode, Vec3 } from '../types';
// Preserve saved demo inventory when upgrading the brand.
try {
 if (typeof localStorage !== 'undefined' && !localStorage.getItem('itone-phase1-v1')) {
  const saved = localStorage.getItem('neutral-ia-phase1-v1');
  if (saved) localStorage.setItem('itone-phase1-v1', saved);
 }
} catch { /* Storage can be unavailable in restricted browser contexts. */ }
interface State {
 data:InventoryData; selected:string|null; query:string; mode:ViewMode; running:boolean; speed:number; labels:boolean; animations:boolean; quality:'baja'|'media'|'alta'; camera:{view:string;target?:Vec3;stamp:number}; panel:'inventario'|'movimientos'|'configuracion'|null; hidden:boolean;
 select:(id:string|null)=>void; focus:(id:string)=>void; setQuery:(q:string)=>void; setMode:(m:ViewMode)=>void;  toggleLabels:()=>void; toggleAnimations:()=>void; setQuality:(q:State['quality'])=>void; setCamera:(view:string,target?:Vec3)=>void; setPanel:(p:State['panel'])=>void;  toggleUI:()=>void; receiveDemoMovement:(input:MovementInput)=>void;
}
export const useWarehouse=create<State>()(persist((set,get)=>({data:seedData(),selected:null,query:'',mode:'normal',running:true,speed:1,labels:true,animations:true,quality:'media',camera:{view:'isometrica',stamp:0},panel:null,hidden:false,
 select:(selected)=>set({selected}),focus:(id)=>{const l=get().data.locations.find(l=>l.id===id);if(l)set({selected:id,camera:{view:'detalle',target:l.position,stamp:Date.now()},panel:null});},setQuery:query=>set({query}),setMode:mode=>set({mode}),toggleLabels:()=>set(s=>({labels:!s.labels})),toggleAnimations:()=>set(s=>({animations:!s.animations})),setQuality:quality=>set({quality}),setCamera:(view,target)=>set({camera:{view,target,stamp:Date.now()}}),setPanel:panel=>set({panel,selected:null}),toggleUI:()=>set(s=>({hidden:!s.hidden})),receiveDemoMovement:input=>set(s=>({data:applyMovement(s.data,input,true)}))
}),{name:'itone-phase1-v1',version:1,partialize:s=>({data:s.data,quality:s.quality,labels:s.labels,animations:s.animations}),merge:(saved,current)=>{const s=saved as Partial<State>;return {...current,...s,running:true,selected:null};}}));
