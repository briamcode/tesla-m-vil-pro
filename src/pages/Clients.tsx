import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockOrders } from '@/data/mockData';
import { 
  Users, 
  Search, 
  Plus, 
  Phone,
  Mail,
  FileText
} from 'lucide-react';
import { useState } from 'react';

export default function Clients() {
  const [searchQuery, setSearchQuery] = useState('');

  // Extract unique clients from orders
  const clients = mockOrders.reduce((acc, order) => {
    if (!acc.find(c => c.id === order.client.id)) {
      acc.push({
        ...order.client,
        ordersCount: mockOrders.filter(o => o.client.id === order.client.id).length,
      });
    }
    return acc;
  }, [] as (typeof mockOrders[0]['client'] & { ordersCount: number })[]);

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.cedula.includes(searchQuery) ||
      client.phone.includes(searchQuery)
  );

  return (
    <div className="min-h-screen">
      <Header 
        title="Clientes" 
        subtitle="Gestión de clientes y historial" 
      />

      <div className="p-6">
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre, cédula o teléfono..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-11"
            />
          </div>
          <Button className="h-11 gap-2 ml-auto">
            <Plus className="h-4 w-4" />
            Nuevo Cliente
          </Button>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredClients.map((client, index) => (
            <div
              key={client.id}
              className="rounded-2xl border border-border bg-card p-5 shadow-card animate-fadeIn hover:shadow-medium transition-all cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary font-semibold text-lg">
                  {client.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground truncate">{client.name}</h3>
                  <p className="text-sm text-muted-foreground">CC: {client.cedula}</p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{client.phone}</span>
                </div>
                {client.email && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{client.email}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground font-medium">{client.ordersCount}</span>
                  <span className="text-muted-foreground">órdenes</span>
                </div>
                <Button variant="ghost" size="sm">
                  Ver historial
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredClients.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Users className="h-16 w-16 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No se encontraron clientes</h3>
            <p className="text-muted-foreground">
              Intenta con otro término de búsqueda
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
