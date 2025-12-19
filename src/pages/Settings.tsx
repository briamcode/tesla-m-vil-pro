import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useAuth } from '@/context/AuthContext';
import { 
  Building2, 
  User, 
  Bell, 
  Shield,
  Palette,
  Save
} from 'lucide-react';
import { toast } from 'sonner';

export default function Settings() {
  const { user } = useAuth();

  const handleSave = () => {
    toast.success('Configuración guardada');
  };

  return (
    <div className="min-h-screen">
      <Header 
        title="Configuración" 
        subtitle="Preferencias del sistema" 
      />

      <div className="p-6 max-w-4xl">
        <div className="space-y-6">
          {/* Business Info */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card animate-fadeIn">
            <div className="flex items-center gap-3 mb-5">
              <div className="rounded-xl bg-primary/10 p-2.5">
                <Building2 className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">Información del Negocio</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="businessName">Nombre del Negocio</Label>
                <Input
                  id="businessName"
                  defaultValue="TESLA MÓVIL"
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="businessPhone">Teléfono</Label>
                <Input
                  id="businessPhone"
                  defaultValue="+57 300 123 4567"
                  className="h-11"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="businessAddress">Dirección</Label>
                <Input
                  id="businessAddress"
                  defaultValue="Calle 123 #45-67, Ciudad"
                  className="h-11"
                />
              </div>
            </div>
          </div>

          {/* User Profile */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card animate-fadeIn" style={{ animationDelay: '50ms' }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="rounded-xl bg-primary/10 p-2.5">
                <User className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">Perfil de Usuario</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="userName">Nombre</Label>
                <Input
                  id="userName"
                  defaultValue={user?.name || ''}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="userEmail">Email</Label>
                <Input
                  id="userEmail"
                  type="email"
                  defaultValue={user?.email || ''}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="userRole">Rol</Label>
                <Input
                  id="userRole"
                  defaultValue={user?.role || ''}
                  disabled
                  className="h-11"
                />
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card animate-fadeIn" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="rounded-xl bg-primary/10 p-2.5">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">Notificaciones</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/30 transition-colors">
                <div>
                  <p className="font-medium text-foreground">Nuevas órdenes</p>
                  <p className="text-sm text-muted-foreground">Recibir notificaciones de nuevas recepciones</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/30 transition-colors">
                <div>
                  <p className="font-medium text-foreground">Órdenes listas</p>
                  <p className="text-sm text-muted-foreground">Alertas cuando una orden está lista para entrega</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/30 transition-colors">
                <div>
                  <p className="font-medium text-foreground">Stock bajo</p>
                  <p className="text-sm text-muted-foreground">Alertas de inventario por debajo del mínimo</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card animate-fadeIn" style={{ animationDelay: '150ms' }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="rounded-xl bg-warning/10 p-2.5">
                <Shield className="h-5 w-5 text-warning" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">Seguridad</h2>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Contraseña Actual</Label>
                <Input
                  id="currentPassword"
                  type="password"
                  placeholder="••••••••"
                  className="h-11"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="newPassword">Nueva Contraseña</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    placeholder="••••••••"
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    className="h-11"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button className="h-11 px-6 gap-2" onClick={handleSave}>
              <Save className="h-4 w-4" />
              Guardar Cambios
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
