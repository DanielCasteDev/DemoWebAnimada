import type { InventoryData, Location, InventoryItem, InventoryMovement, Product } from '../types';
import { aisleX, zones } from '../constants/warehouse';
export function seedData(): InventoryData {
 const now = Date.now();
 const names = ['Resina industrial','Adhesivo de alta resistencia','Pigmento verde','Pigmento azul','Aceite industrial','Materia prima A','Materia prima B','Producto terminado estándar','Producto terminado premium'];
 const codes = ['A08606','B18663','C08695','C08694','A08688','MP-001','MP-002','PT-001','PT-002'];
 const palette = ['#b58a55','#4c9981','#548aa8','#8b7baa','#bc655b','#b49c6d'];
 const products: Product[] = Array.from({length:100},(_,i)=>({id:codes[i]??`IND-${String(i+1).padStart(3,'0')}`,name:names[i]??`${['Polímero técnico','Aditivo concentrado','Compuesto industrial','Emulsión base','Sellador','Recubrimiento'][i%6]} ${String(i+1).padStart(3,'0')}`,category:i<7?'Materia prima':i%3===0?'Producto terminado':'Insumos industriales',unit:'ud',barcode:`7501000${String(i).padStart(6,'0')}`,color:palette[i%6],minimum:150}));
 const batches = products.map((p,i)=>({id:`LOT-${String(i+1).padStart(4,'0')}`,productId:p.id,receivedAt:new Date(now-(7+(i*13)%210)*86400000).toISOString()}));
 const locations: Location[]=[];
 for(let a=0;a<4;a++) for(let r=1;r<=10;r++) for(let l=1;l<=3;l++) for(let s=0;s<2;s++) {
  const i=locations.length;
  locations.push({id:`${'ABCD'[a]}-${String(r).padStart(2,'0')}-${String(l).padStart(2,'0')}-${s===0?'I':'D'}`,warehouseId:'ALM-01',zone:'almacenamiento',aisle:'ABCD'[a],rack:r,level:l,side:s===0?'I':'D',capacity:1000,unit:'ud',state:i%47===0?'bloqueada':i%41===0?'reservada':'disponible',position:[aisleX[a]+(s===0?-2.5:2.5),.55+(l-1)*2.15,-24+(r-1)*3.7]});
 }
 zones.forEach(z=>locations.push({id:z.id,warehouseId:'ALM-01',zone:z.type,aisle:'—',rack:0,level:1,side:'—',capacity:12000,unit:'ud',state:'disponible',position:[z.position[0],.3,z.position[2]]}));
 const inventory: InventoryItem[]=[];
 locations.forEach((loc,i)=>{if(loc.state==='disponible' && (i%13!==0 || i>=240)) inventory.push({locationId:loc.id,productId:products[i%100].id,batchId:batches[i%100].id,quantity:i<240?760+(i*31)%241:450+(i*127)%1400,committed:0});});
 // Every historical receipt contributes to the current stock: no unrelated ledger numbers.
 const movements:InventoryMovement[]=[];
 const portions = inventory.map((_,i)=>Math.floor(500/inventory.length)+(i<500%inventory.length?1:0));
 inventory.forEach((it,i)=>{let remaining=it.quantity;for(let j=0;j<portions[i];j++){const qty=j===portions[i]-1?remaining:Math.floor(it.quantity/portions[i]);remaining-=qty;movements.push({id:`H-${movements.length}`,type:'Entrada',productId:it.productId,batchId:it.batchId,from:'Proveedor',to:it.locationId,quantity:qty,operatorId:`OP-${i%8+1}`,notes:'Recepción inicial verificada',date:new Date(now-((i*17+j*31)%480)*60000).toISOString(),simulated:true});}});
 movements.sort((a,b)=>b.date.localeCompare(a.date));
 return {locations,products,batches,inventory,movements,operators:['Carlos Méndez','Ana Torres','Luis García','María López','Jorge Ruiz','Elena Díaz','Pedro Flores','Sofía Ramos'].map((name,i)=>({id:`OP-${i+1}`,name})),orders:Array.from({length:20},(_,i)=>({id:`PED-${String(1041+i)}`,productId:products[i].id,quantity:40+i*5,status:'pendiente'})),productionOrders:Array.from({length:10},(_,i)=>({id:`OPR-${2021+i}`,productId:products[7+i].id,quantity:200+i*20,status:'en proceso'})),forklifts:Array.from({length:5},(_,i)=>({id:`FLT-0${i+1}`,operatorId:`OP-${i+1}`,status:'disponible'})),trucks:[{id:'TRK-01',plate:'MX-482-K',type:'recepcion'},{id:'TRK-02',plate:'MX-756-L',type:'recepcion'},{id:'TRK-03',plate:'MX-291-P',type:'despacho'}]};
}
