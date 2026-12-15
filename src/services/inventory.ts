import type { InventoryData, InventoryMovement, MovementInput } from '../types';
export function used(data:InventoryData,id:string){return data.inventory.filter(i=>i.locationId===id).reduce((s,i)=>s+i.quantity,0)}
export function applyMovement(data:InventoryData,input:MovementInput,simulated=false):InventoryData {
 if(!Number.isFinite(input.quantity)||input.quantity<=0||!Number.isInteger(input.quantity)) throw new Error('Ingresa una cantidad entera mayor que cero.');
 const incoming=['Entrada','Producción'].includes(input.type), outgoing=['Salida','Despacho'].includes(input.type);
 const product=data.products.find(p=>p.id===input.productId);
 if(!product || !data.batches.some(b=>b.id===input.batchId&&b.productId===input.productId)) throw new Error('El lote no corresponde al producto.');
 if(!data.operators.some(o=>o.id===input.operatorId)) throw new Error('Selecciona un operador válido.');
 if(!incoming && !outgoing && input.from===input.to) throw new Error('El origen y el destino deben ser diferentes.');
 const from=data.locations.find(l=>l.id===input.from),to=data.locations.find(l=>l.id===input.to);
 if(!incoming && (!from||from.state!=='disponible')) throw new Error('El origen está bloqueado, reservado o no existe.');
 if(!outgoing && (!to||to.state!=='disponible')) throw new Error('El destino está bloqueado, reservado o no existe.');
 if((!incoming&&from?.unit!==product.unit)||(!outgoing&&to?.unit!==product.unit)) throw new Error('La unidad de medida no es compatible.');
 const source=data.inventory.find(i=>i.locationId===input.from&&i.productId===input.productId&&i.batchId===input.batchId);
 if(!incoming&&(!source||source.quantity-source.committed<input.quantity)) throw new Error('Existencia disponible insuficiente para este lote.');
 if(!outgoing&&to&&used(data,to.id)+input.quantity>to.capacity) throw new Error('La cantidad supera la capacidad disponible.');
 if(!outgoing&&to?.zone==='almacenamiento'&&data.inventory.some(i=>i.locationId===to.id&&(i.productId!==input.productId||i.batchId!==input.batchId))) throw new Error('El rack contiene otro producto o lote. Selecciona una ubicación vacía o compatible.');
 const inventory=data.inventory.map(i=>({...i}));
 if(!incoming){const src=inventory.find(i=>i.locationId===input.from&&i.productId===input.productId&&i.batchId===input.batchId)!;src.quantity-=input.quantity;}
 if(!outgoing){const dst=inventory.find(i=>i.locationId===input.to&&i.productId===input.productId&&i.batchId===input.batchId);if(dst)dst.quantity+=input.quantity;else inventory.push({locationId:input.to,productId:input.productId,batchId:input.batchId,quantity:input.quantity,committed:0});}
 const movement:InventoryMovement={...input,from:incoming?input.type==='Producción'?'Producción':'Proveedor':input.from,to:outgoing?'Transporte':input.to,id:crypto.randomUUID(),date:new Date().toISOString(),simulated};
 return {...data,inventory:inventory.filter(i=>i.quantity>0),movements:[movement,...data.movements].slice(0,3000)};
}
/** Adapter boundary: REST endpoints can replace the local provider here. */
export const dataService={mode:import.meta.env.VITE_USE_MOCK_DATA!=='false'?'mock':'rest',baseUrl:import.meta.env.VITE_API_URL??'http://localhost:3000/api'};
