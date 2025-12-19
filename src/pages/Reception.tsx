import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { PatternLock } from '@/components/PatternLock';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  User, 
  Smartphone, 
  FileText, 
  Lock, 
  Camera,
  Save,
  Plus
} from 'lucide-react';
import { toast } from 'sonner';

const CHECKLIST_ITEMS = [
  { id: 'bateria', label: 'Batería' },
  { id: 'tapa', label: 'Tapa' },
  { id: 'sim', label: 'Sim Card' },
  { id: 'memoria', label: 'Memoria' },
  { id: 'pantalla', label: 'Pantalla' },
];

interface FormData {
  client: {
    name: string;
    cedula: string;
    phone: string;
    email: string;
  };
  device: {
    brand: string;
    model: string;
    imei: string;
    color: string;
  };
  issue: string;
  checklist: Record<string, boolean>;
  unlockPattern: number[];
  unlockPassword: string;
  initialValue: string;
  deposit: string;
  notes: string;
}

export default function Reception() {
  const [formData, setFormData] = useState<FormData>({
    client: { name: '', cedula: '', phone: '', email: '' },
    device: { brand: '', model: '', imei: '', color: '' },
    issue: '',
    checklist: {},
    unlockPattern: [],
    unlockPassword: '',
    initialValue: '',
    deposit: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate required fields
    if (!formData.client.name || !formData.client.cedula || !formData.device.imei) {
      toast.error('Por favor complete los campos requeridos');
      return;
    }
    
    toast.success('Orden creada exitosamente', {
      description: `Orden registrada para ${formData.client.name}`,
    });
  };

  const updateClient = (field: keyof FormData['client'], value: string) => {
    setFormData(prev => ({
      ...prev,
      client: { ...prev.client, [field]: value }
    }));
  };

  const updateDevice = (field: keyof FormData['device'], value: string) => {
    setFormData(prev => ({
      ...prev,
      device: { ...prev.device, [field]: value }
    }));
  };

  const toggleChecklist = (id: string) => {
    setFormData(prev => ({
      ...prev,
      checklist: { ...prev.checklist, [id]: !prev.checklist[id] }
    }));
  };

  return (
    <div className="min-h-screen">
      <Header 
        title="Nueva Recepción" 
        subtitle="Registrar nuevo equipo para reparación" 
      />

      <form onSubmit={handleSubmit} className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Client & Device */}
          <div className="lg:col-span-2 space-y-6">
            {/* Client Info */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card animate-fadeIn">
              <div className="flex items-center gap-3 mb-5">
                <div className="rounded-xl bg-primary/10 p-2.5">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">Datos del Cliente</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre Completo *</Label>
                  <Input
                    id="name"
                    placeholder="Juan Carlos Pérez"
                    value={formData.client.name}
                    onChange={(e) => updateClient('name', e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cedula">Cédula *</Label>
                  <Input
                    id="cedula"
                    placeholder="1234567890"
                    value={formData.client.cedula}
                    onChange={(e) => updateClient('cedula', e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    placeholder="+57 300 123 4567"
                    value={formData.client.phone}
                    onChange={(e) => updateClient('phone', e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="cliente@email.com"
                    value={formData.client.email}
                    onChange={(e) => updateClient('email', e.target.value)}
                    className="h-11"
                  />
                </div>
              </div>
            </div>

            {/* Device Info */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card animate-fadeIn" style={{ animationDelay: '50ms' }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="rounded-xl bg-primary/10 p-2.5">
                  <Smartphone className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">Datos del Equipo</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="brand">Marca</Label>
                  <Input
                    id="brand"
                    placeholder="Apple, Samsung, Xiaomi..."
                    value={formData.device.brand}
                    onChange={(e) => updateDevice('brand', e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model">Modelo</Label>
                  <Input
                    id="model"
                    placeholder="iPhone 14 Pro Max"
                    value={formData.device.model}
                    onChange={(e) => updateDevice('model', e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imei">IMEI *</Label>
                  <Input
                    id="imei"
                    placeholder="353456789012345"
                    value={formData.device.imei}
                    onChange={(e) => updateDevice('imei', e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="color">Color</Label>
                  <Input
                    id="color"
                    placeholder="Negro, Blanco, Azul..."
                    value={formData.device.color}
                    onChange={(e) => updateDevice('color', e.target.value)}
                    className="h-11"
                  />
                </div>
              </div>
            </div>

            {/* Issue Description */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card animate-fadeIn" style={{ animationDelay: '100ms' }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="rounded-xl bg-primary/10 p-2.5">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">Descripción del Problema</h2>
              </div>

              <Textarea
                placeholder="Describa el problema reportado por el cliente..."
                value={formData.issue}
                onChange={(e) => setFormData(prev => ({ ...prev, issue: e.target.value }))}
                className="min-h-[120px] resize-none"
              />
            </div>

            {/* Pricing */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card animate-fadeIn" style={{ animationDelay: '150ms' }}>
              <h2 className="text-lg font-semibold text-foreground mb-5">Cotización</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="initialValue">Valor Inicial</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="initialValue"
                      type="number"
                      placeholder="0"
                      value={formData.initialValue}
                      onChange={(e) => setFormData(prev => ({ ...prev, initialValue: e.target.value }))}
                      className="h-11 pl-7"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deposit">Abono</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="deposit"
                      type="number"
                      placeholder="0"
                      value={formData.deposit}
                      onChange={(e) => setFormData(prev => ({ ...prev, deposit: e.target.value }))}
                      className="h-11 pl-7"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Saldo</Label>
                  <div className="h-11 flex items-center px-3 rounded-lg bg-muted text-foreground font-medium">
                    ${((Number(formData.initialValue) || 0) - (Number(formData.deposit) || 0)).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Checklist & Security */}
          <div className="space-y-6">
            {/* Reception Checklist */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card animate-fadeIn" style={{ animationDelay: '200ms' }}>
              <h2 className="text-lg font-semibold text-foreground mb-5">Checklist de Recepción</h2>
              
              <div className="space-y-3">
                {CHECKLIST_ITEMS.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center gap-3 p-3 rounded-xl border border-border hover:bg-muted/30 cursor-pointer transition-colors"
                  >
                    <Checkbox
                      checked={formData.checklist[item.id] || false}
                      onCheckedChange={() => toggleChecklist(item.id)}
                    />
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Security Info */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card animate-fadeIn" style={{ animationDelay: '250ms' }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="rounded-xl bg-warning/10 p-2.5">
                  <Lock className="h-5 w-5 text-warning" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">Información de Seguridad</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="mb-3 block">Patrón de Desbloqueo</Label>
                  <div className="flex justify-center">
                    <PatternLock
                      value={formData.unlockPattern}
                      onChange={(pattern) => setFormData(prev => ({ ...prev, unlockPattern: pattern }))}
                      size={180}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Contraseña / PIN</Label>
                  <Input
                    id="password"
                    type="text"
                    placeholder="****"
                    value={formData.unlockPassword}
                    onChange={(e) => setFormData(prev => ({ ...prev, unlockPassword: e.target.value }))}
                    className="h-11"
                  />
                </div>
              </div>
            </div>

            {/* Photo Upload */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card animate-fadeIn" style={{ animationDelay: '300ms' }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="rounded-xl bg-primary/10 p-2.5">
                  <Camera className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">Fotos de Recepción</h2>
              </div>

              <button
                type="button"
                className="w-full h-32 rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-muted/30 transition-colors flex flex-col items-center justify-center gap-2"
              >
                <Plus className="h-8 w-8 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Agregar fotos</span>
              </button>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-6 flex justify-end gap-3">
          <Button type="button" variant="outline" className="h-11 px-6">
            Cancelar
          </Button>
          <Button type="submit" className="h-11 px-6 gap-2">
            <Save className="h-4 w-4" />
            Guardar Orden
          </Button>
        </div>
      </form>
    </div>
  );
}
