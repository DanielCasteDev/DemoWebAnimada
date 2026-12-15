import { useEffect } from 'react';
import { useWarehouse } from '../store/useWarehouse';
import { used } from '../services/inventory';
import type { InventoryData, MovementInput } from '../types';
export function nextMovement(d:InventoryData):MovementInput|null {
 const available=d.inventory.filter(i=>i.quantity-i.committed>20&&d.locations.find(l=>l.id===i.locationId)?.state==='disponible');
 if(!available.length)return null;
 const item=available[Math.floor(Math.random()*available.length)];
 const loc=d.locations.find(l=>l.id===item.locationId)!;
 const flow={recepcion:'almacenamiento',almacenamiento:'picking',picking:'embalaje',embalaje:'staging',staging:'despacho',produccion:'almacenamiento'}[loc.zone];
 const base={productId:item.productId,batchId:item.batchId,quantity:Math.min(40+Math.floor(Math.random()*80),item.quantity-item.committed),operatorId:d.operators[Math.floor(Math.random()*d.operators.length)].id,notes:'Operación automática · simulación'};
 if(Math.random()<.25){const to=d.locations.find(l=>l.zone==='recepcion'&&l.state==='disponible'&&used(d,l.id)+base.quantity<=l.capacity);if(to)return {...base,type:'Entrada',from:'Proveedor',to:to.id};}
 if(flow==='despacho')return {...base,type:'Despacho',from:loc.id,to:'Transporte'};
 const candidates=d.locations.filter(l=>l.zone===flow&&l.state==='disponible'&&used(d,l.id)+base.quantity<=l.capacity&&(l.zone!=='almacenamiento'||!d.inventory.some(i=>i.locationId===l.id&&(i.productId!==item.productId||i.batchId!==item.batchId))));
 const to=candidates[Math.floor(Math.random()*candidates.length)];
 if(!to)return null;
 return {...base,type:flow==='picking'?'Picking':flow==='embalaje'?'Embalaje':flow==='staging'?'Staging':loc.zone==='produccion'?'Transferencia':'Transferencia',from:loc.id,to:to.id};
}
export function useSimulation(){
 const running=useWarehouse(s=>s.running),speed=useWarehouse(s=>s.speed);
 useEffect(()=>{if(!running)return;let timer:ReturnType<typeof setTimeout>;let disposed=false;const tick=()=>{timer=setTimeout(()=>{if(disposed)return;const s=useWarehouse.getState(),m=nextMovement(s.data);if(m){try{s.receiveDemoMovement(m)}catch{/* Inventory may have changed while an operation was queued. */}}tick();},(8000+Math.random()*7000)/speed)};tick();return()=>{disposed=true;clearTimeout(timer)}},[running,speed]);
}
