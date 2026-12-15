import type { WarehouseZone, Warehouse, MovementType } from '../types';
export const warehouse: Warehouse = { id: 'ALM-01', name: 'Almacén General', width: 80, depth: 60 };
export const zones: WarehouseZone[] = [
 ...[0,1,2].map(i => ({ id: `REC-0${i+1}`, name: 'Recepción', type: 'recepcion' as const, color:'#38bdf8', position:[-32,0,-20+i*14] as [number,number,number],size:[12,12] as [number,number] })),
 ...[0,1,2].map(i => ({ id:`STG-0${i+1}`,name:'Staging · despacho',type:'staging' as const,color:'#a78bfa',position:[31,0,-21+i*9] as [number,number,number],size:[15,7.6] as [number,number] })),
 ...['PICK-01','PICK-02','PACK-01','PACK-02'].map((id,i)=>({id,name:i<2?'Picking':'Embalaje',type:i<2?'picking' as const:'embalaje' as const,color:'#fb923c',position:[27+(i%2)*8,0,7+Math.floor(i/2)*7] as [number,number,number],size:[7,6] as [number,number]})),
 ...['PROD-01','PROD-02','PROD-03','PT-01'].map((id,i)=>({id,name:i===3?'Producto terminado':'Producción',type:'produccion' as const,color:'#2dd4bf',position:[-28+i*19,0,24] as [number,number,number],size:[17,8] as [number,number]})),
];
export const aisleX = [-19,-7,5,17];
export const movementTypes: MovementType[] = ['Entrada','Salida','Transferencia','Producción','Picking','Embalaje','Staging','Despacho'];
export const modeLabels = {normal:'Vista realista',ocupacion:'Ocupación',antiguedad:'Antigüedad',disponibilidad:'Disponibilidad',flujo:'Flujo logístico'};
export const num = (n:number) => new Intl.NumberFormat('es-MX').format(n);
