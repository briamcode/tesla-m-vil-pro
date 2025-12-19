import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { StatusBadge, OrderStatus, statusLabels } from '@/components/ui/StatusBadge';
import { PatternLock } from '@/components/PatternLock';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { mockOrders, mockInventory } from '@/data/mockData';
import { Order, Part } from '@/types/order';
import { 
  Smartphone, 
  User, 
  Lock, 
  Eye, 
  EyeOff,
  ArrowRight,
  Plus,
  Trash2,
  Camera,
  Save,
  Package,
  Search,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const STATUS_FLOW: OrderStatus[] = [
  'DIAGNOSTICO',
  'REPARACION',
  'ESPERANDO_REPUESTOS',
  'LISTO',
];

export default function Workshop() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [techNotes, setTechNotes] = useState('');
  const [partsDialogOpen, setPartsDialogOpen] = useState(false);
  const [partSearch, setPartSearch] = useState('');
  const [addedParts, setAddedParts] = useState<Part[]>([]);

  // Filter active orders (DIAGNOSTICO or REPARACION)
  const activeOrders = mockOrders.filter(
    (o) => o.status === 'DIAGNOSTICO' || o.status === 'REPARACION' || o.status === 'ESPERANDO_REPUESTOS'
  );

  const handleSelectOrder = (order: Order) => {
    setSelectedOrder(order);
    setTechNotes(order.technicianNotes || '');
    setAddedParts(order.parts || []);
  };

  const handleStatusChange = (newStatus: OrderStatus) => {
    if (!selectedOrder) return;
    
    setSelectedOrder({ ...selectedOrder, status: newStatus });
    toast.success(`Estado actualizado a ${statusLabels[newStatus]}`);
  };

  const handleAddPart = (part: typeof mockInventory[0]) => {
    const newPart: Part = {
      id: part.id,
      name: part.name,
      sku: part.sku,
      price: part.price,
      quantity: 1,
    };
    setAddedParts([...addedParts, newPart]);
    setPartsDialogOpen(false);
    toast.success(`${part.name} agregado`);
  };

  const handleRemovePart = (partId: string) => {
    setAddedParts(addedParts.filter(p => p.id !== partId));
  };

  const calculateTotal = () => {
    const partsTotal = addedParts.reduce((sum, p) => sum + p.price * p.quantity, 0);
    const initialValue = selectedOrder?.initialValue || 0;
    return initialValue + partsTotal;
  };

  const calculateBalance = () => {
    return calculateTotal() - (selectedOrder?.deposit || 0);
  };

  const filteredInventory = mockInventory.filter(
    (item) =>
      item.name.toLowerCase().includes(partSearch.toLowerCase()) ||
      item.sku.toLowerCase().includes(partSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <Header 
        title="Mesa de Trabajo" 
        subtitle="Panel del técnico" 
      />

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Orders List */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl border border-border bg-card shadow-card">
              <div className="p-4 border-b border-border">
                <h2 className="font-semibold text-foreground">Órdenes Activas</h2>
                <p className="text-sm text-muted-foreground">{activeOrders.length} trabajos pendientes</p>
              </div>
              <div className="divide-y divide-border max-h-[calc(100vh-16rem)] overflow-y-auto">
                {activeOrders.length > 0 ? (
                  activeOrders.map((order, index) => (
                    <button
                      key={order.id}
                      onClick={() => handleSelectOrder(order)}
                      className={cn(
                        "w-full p-4 text-left hover:bg-muted/30 transition-colors animate-fadeIn",
                        selectedOrder?.id === order.id && "bg-muted/50"
                      )}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className="font-medium text-foreground">{order.orderNumber}</span>
                        <StatusBadge status={order.status} showIcon={false} />
                      </div>
                      <p className="text-sm text-foreground">
                        {order.device.brand} {order.device.model}
                      </p>
                      <p className="text-xs text-muted-foreground truncate mt-1">
                        {order.issue}
                      </p>
                    </button>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-12">
                    <CheckCircle2 className="h-12 w-12 text-success/30 mb-3" />
                    <p className="text-muted-foreground">No hay órdenes activas</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Order Details */}
          <div className="lg:col-span-2">
            {selectedOrder ? (
              <div className="space-y-6 animate-fadeIn">
                {/* Order Header */}
                <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="text-xl font-semibold text-foreground">{selectedOrder.orderNumber}</h2>
                        <StatusBadge status={selectedOrder.status} />
                      </div>
                      <p className="text-muted-foreground mt-1">
                        {selectedOrder.device.brand} {selectedOrder.device.model}
                      </p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                      <Smartphone className="h-6 w-6 text-muted-foreground" />
                    </div>
                  </div>

                  {/* Status Flow */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {STATUS_FLOW.map((status, index) => {
                      const isCurrent = selectedOrder.status === status;
                      const isPast = STATUS_FLOW.indexOf(selectedOrder.status) > index;
                      
                      return (
                        <div key={status} className="flex items-center gap-2">
                          <Button
                            variant={isCurrent ? "default" : isPast ? "secondary" : "outline"}
                            size="sm"
                            onClick={() => handleStatusChange(status)}
                            className={cn(
                              "transition-all",
                              isCurrent && "ring-2 ring-primary/30"
                            )}
                          >
                            {statusLabels[status]}
                          </Button>
                          {index < STATUS_FLOW.length - 1 && (
                            <ArrowRight className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Security Info */}
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="rounded-xl bg-warning/10 p-2.5">
                        <Lock className="h-5 w-5 text-warning" />
                      </div>
                      <h3 className="font-semibold text-foreground">Acceso al Equipo</h3>
                    </div>

                    {selectedOrder.unlockPattern && selectedOrder.unlockPattern.length > 0 && (
                      <div className="mb-4">
                        <Label className="mb-2 block text-sm">Patrón de Desbloqueo</Label>
                        <div className="flex justify-center">
                          <PatternLock
                            value={selectedOrder.unlockPattern}
                            onChange={() => {}}
                            readOnly
                            size={140}
                          />
                        </div>
                      </div>
                    )}

                    {selectedOrder.unlockPassword && (
                      <div>
                        <Label className="mb-2 block text-sm">Contraseña / PIN</Label>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-10 flex items-center px-3 rounded-lg bg-muted font-mono text-lg">
                            {showPassword ? selectedOrder.unlockPassword : '••••'}
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Client Info */}
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="rounded-xl bg-primary/10 p-2.5">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground">Cliente</h3>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Nombre</p>
                        <p className="font-medium text-foreground">{selectedOrder.client.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Cédula</p>
                        <p className="font-medium text-foreground">{selectedOrder.client.cedula}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Teléfono</p>
                        <p className="font-medium text-foreground">{selectedOrder.client.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Parts & Pricing */}
                <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-primary/10 p-2.5">
                        <Package className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground">Repuestos y Facturación</h3>
                    </div>

                    <Dialog open={partsDialogOpen} onOpenChange={setPartsDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="gap-2">
                          <Plus className="h-4 w-4" />
                          Agregar Repuesto
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                          <DialogTitle>Seleccionar Repuesto</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                              placeholder="Buscar por nombre o SKU..."
                              value={partSearch}
                              onChange={(e) => setPartSearch(e.target.value)}
                              className="pl-9"
                            />
                          </div>
                          <div className="max-h-64 overflow-y-auto space-y-2">
                            {filteredInventory.map((item) => (
                              <button
                                key={item.id}
                                onClick={() => handleAddPart(item)}
                                className="w-full flex items-center justify-between p-3 rounded-xl border border-border hover:bg-muted/30 transition-colors text-left"
                              >
                                <div>
                                  <p className="font-medium text-foreground">{item.name}</p>
                                  <p className="text-sm text-muted-foreground">{item.sku} - Stock: {item.stock}</p>
                                </div>
                                <span className="font-semibold text-foreground">
                                  ${item.price.toLocaleString()}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {addedParts.length > 0 ? (
                    <div className="space-y-2 mb-4">
                      {addedParts.map((part) => (
                        <div
                          key={part.id}
                          className="flex items-center justify-between p-3 rounded-xl bg-muted/30"
                        >
                          <div>
                            <p className="font-medium text-foreground">{part.name}</p>
                            <p className="text-sm text-muted-foreground">{part.sku}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-foreground">
                              ${part.price.toLocaleString()}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                              onClick={() => handleRemovePart(part.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground mb-4">No se han agregado repuestos</p>
                  )}

                  <div className="border-t border-border pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Valor inicial</span>
                      <span className="text-foreground">${selectedOrder.initialValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Repuestos</span>
                      <span className="text-foreground">
                        ${addedParts.reduce((sum, p) => sum + p.price, 0).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Abono</span>
                      <span className="text-success">-${selectedOrder.deposit.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold pt-2 border-t border-border">
                      <span className="text-foreground">Saldo Pendiente</span>
                      <span className="text-primary">${calculateBalance().toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Technician Notes */}
                <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
                  <h3 className="font-semibold text-foreground mb-4">Notas Técnicas (Internas)</h3>
                  <Textarea
                    placeholder="Agregar notas técnicas sobre la reparación..."
                    value={techNotes}
                    onChange={(e) => setTechNotes(e.target.value)}
                    className="min-h-[100px] resize-none"
                  />
                </div>

                {/* Photos */}
                <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="rounded-xl bg-primary/10 p-2.5">
                      <Camera className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">Evidencia del Proceso</h3>
                  </div>

                  <button
                    type="button"
                    className="w-full h-24 rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-muted/30 transition-colors flex flex-col items-center justify-center gap-2"
                  >
                    <Plus className="h-6 w-6 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Agregar fotos del proceso</span>
                  </button>
                </div>

                {/* Save Button */}
                <div className="flex justify-end">
                  <Button className="h-11 px-6 gap-2" onClick={() => toast.success('Cambios guardados')}>
                    <Save className="h-4 w-4" />
                    Guardar Cambios
                  </Button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card p-12 shadow-card flex flex-col items-center justify-center text-center">
                <Clock className="h-16 w-16 text-muted-foreground/30 mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Selecciona una orden</h3>
                <p className="text-muted-foreground max-w-sm">
                  Elige una orden de la lista para ver los detalles y comenzar a trabajar
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
