import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockInventory } from '@/data/mockData';
import { 
  Package, 
  Search, 
  Plus, 
  AlertTriangle,
  Filter
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Inventory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'low'>('all');

  const filteredItems = mockInventory
    .filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'all' || item.stock <= item.minStock;
      return matchesSearch && matchesFilter;
    });

  const lowStockCount = mockInventory.filter((i) => i.stock <= i.minStock).length;

  return (
    <div className="min-h-screen">
      <Header 
        title="Inventario" 
        subtitle="Gestión de repuestos y partes" 
      />

      <div className="p-6">
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre o SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-11"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              className="h-11"
            >
              Todos ({mockInventory.length})
            </Button>
            <Button
              variant={filter === 'low' ? 'default' : 'outline'}
              onClick={() => setFilter('low')}
              className="h-11 gap-2"
            >
              <AlertTriangle className="h-4 w-4" />
              Stock Bajo ({lowStockCount})
            </Button>
          </div>
          <Button className="h-11 gap-2 ml-auto">
            <Plus className="h-4 w-4" />
            Nuevo Artículo
          </Button>
        </div>

        {/* Inventory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item, index) => {
            const isLowStock = item.stock <= item.minStock;
            
            return (
              <div
                key={item.id}
                className={cn(
                  "rounded-2xl border bg-card p-5 shadow-card animate-fadeIn transition-all hover:shadow-medium",
                  isLowStock ? "border-warning/50" : "border-border"
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted">
                    <Package className="h-5 w-5 text-muted-foreground" />
                  </div>
                  {isLowStock && (
                    <span className="flex items-center gap-1 text-xs font-medium text-warning bg-warning/10 px-2 py-1 rounded-full">
                      <AlertTriangle className="h-3 w-3" />
                      Stock bajo
                    </span>
                  )}
                </div>

                <h3 className="font-semibold text-foreground mb-1">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{item.sku}</p>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground">Stock</p>
                    <p className={cn(
                      "text-lg font-semibold",
                      isLowStock ? "text-warning" : "text-foreground"
                    )}>
                      {item.stock} <span className="text-sm font-normal text-muted-foreground">/ {item.minStock} min</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Precio</p>
                    <p className="text-lg font-semibold text-foreground">
                      ${item.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Package className="h-16 w-16 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No se encontraron artículos</h3>
            <p className="text-muted-foreground">
              Intenta con otro término de búsqueda
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
