export type OrderStatus = 
  | 'RECEPCION'
  | 'DIAGNOSTICO'
  | 'REPARACION'
  | 'ESPERANDO_REPUESTOS'
  | 'LISTO'
  | 'ENTREGADO'
  | 'CANCELADO';

export interface Client {
  id: string;
  name: string;
  cedula: string;
  phone: string;
  email?: string;
}

export interface Device {
  brand: string;
  model: string;
  imei: string;
  color?: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface Part {
  id: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  client: Client;
  device: Device;
  status: OrderStatus;
  issue: string;
  checklist: ChecklistItem[];
  unlockPattern?: number[];
  unlockPassword?: string;
  initialValue: number;
  deposit: number;
  parts: Part[];
  totalValue: number;
  balance: number;
  technicianNotes?: string;
  clientNotes?: string;
  photos: {
    reception: string[];
    during: string[];
    delivery: string[];
  };
  assignedTechnician?: string;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  compatible: string[];
}
