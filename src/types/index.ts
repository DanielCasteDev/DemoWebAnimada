export type Vec3 = [number, number, number];
export type ZoneType = 'recepcion' | 'almacenamiento' | 'staging' | 'picking' | 'embalaje' | 'produccion';
export interface Warehouse { id: string; name: string; width: number; depth: number }
export interface WarehouseZone { id: string; name: string; type: ZoneType; color: string; position: Vec3; size: [number, number] }
export interface Rack { id: string; aisle: string; position: number }
export interface Location { id: string; warehouseId: string; zone: ZoneType; aisle: string; rack: number; level: number; side: string; capacity: number; unit: string; state: 'disponible' | 'bloqueada' | 'reservada'; position: Vec3 }
export interface Product { id: string; name: string; category: string; unit: string; barcode: string; color: string; minimum: number }
export interface Batch { id: string; productId: string; receivedAt: string }
export interface InventoryItem { locationId: string; productId: string; batchId: string; quantity: number; committed: number }
export type MovementType = 'Entrada' | 'Salida' | 'Transferencia' | 'Producción' | 'Picking' | 'Embalaje' | 'Staging' | 'Despacho';
export interface MovementInput { type: MovementType; productId: string; batchId: string; from: string; to: string; quantity: number; operatorId: string; notes: string }
export interface InventoryMovement extends MovementInput { id: string; date: string; simulated: boolean }
export interface Forklift { id: string; operatorId: string; status: 'disponible' | 'en ruta' }
export interface Truck { id: string; plate: string; type: 'recepcion' | 'despacho' }
export interface Operator { id: string; name: string }
export interface SalesOrder { id: string; productId: string; quantity: number; status: 'pendiente' | 'picking' | 'embalaje' | 'staging' | 'despachado' }
export interface ProductionOrder { id: string; productId: string; quantity: number; status: 'en proceso' | 'terminada' }
export interface Alert { id: string; message: string; target: string; severity: 'info' | 'warning' }
export interface InventoryData { locations: Location[]; products: Product[]; batches: Batch[]; inventory: InventoryItem[]; movements: InventoryMovement[]; operators: Operator[]; orders: SalesOrder[]; productionOrders: ProductionOrder[]; forklifts: Forklift[]; trucks: Truck[] }
export type ViewMode = 'normal' | 'ocupacion' | 'antiguedad' | 'disponibilidad' | 'flujo';
