import { Header } from '@/components/layout/Header';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { mockOrders, dashboardStats } from '@/data/mockData';
import { 
  ClipboardList, 
  Wrench, 
  CheckCircle2, 
  DollarSign,
  TrendingUp,
  Clock,
  ArrowRight,
  Smartphone
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const stats = [
  {
    label: 'Órdenes Activas',
    value: dashboardStats.activeOrders,
    icon: Wrench,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    label: 'Completadas Hoy',
    value: dashboardStats.completedToday,
    icon: CheckCircle2,
    color: 'text-success',
    bgColor: 'bg-success/10',
  },
  {
    label: 'Listas para Entrega',
    value: dashboardStats.pendingDelivery,
    icon: Clock,
    color: 'text-warning',
    bgColor: 'bg-warning/10',
  },
  {
    label: 'Ingresos del Mes',
    value: `$${(dashboardStats.revenue / 1000000).toFixed(1)}M`,
    icon: DollarSign,
    color: 'text-success',
    bgColor: 'bg-success/10',
  },
];

export default function Dashboard() {
  const recentOrders = mockOrders.slice(0, 5);
  const activeOrders = mockOrders.filter(
    (o) => o.status === 'DIAGNOSTICO' || o.status === 'REPARACION'
  );

  return (
    <div className="min-h-screen">
      <Header 
        title="Dashboard" 
        subtitle="Bienvenido a Tesla Móvil SmartFix Pro" 
      />

      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card p-5 shadow-card animate-fadeIn"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-2xl font-semibold text-foreground">
                    {stat.value}
                  </p>
                </div>
                <div className={`rounded-xl p-2.5 ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Orders */}
          <div className="lg:col-span-2 rounded-2xl border border-border bg-card shadow-card">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Órdenes en Proceso</h2>
                <p className="text-sm text-muted-foreground">Trabajos activos en el taller</p>
              </div>
              <Link to="/workshop">
                <Button variant="ghost" size="sm" className="gap-1.5">
                  Ver todo
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="divide-y divide-border">
              {activeOrders.length > 0 ? (
                activeOrders.map((order, index) => (
                  <div
                    key={order.id}
                    className="flex items-center gap-4 p-4 hover:bg-muted/30 transition-colors animate-fadeIn"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted">
                      <Smartphone className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">{order.orderNumber}</span>
                        <StatusBadge status={order.status} />
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        {order.device.brand} {order.device.model} - {order.client.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">
                        ${order.balance.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">Pendiente</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Wrench className="h-12 w-12 text-muted-foreground/30 mb-3" />
                  <p className="text-muted-foreground">No hay órdenes en proceso</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <h3 className="text-lg font-semibold text-foreground mb-4">Acciones Rápidas</h3>
              <div className="space-y-2">
                <Link to="/reception" className="block">
                  <Button variant="outline" className="w-full justify-start gap-3 h-12">
                    <ClipboardList className="h-5 w-5 text-primary" />
                    Nueva Recepción
                  </Button>
                </Link>
                <Link to="/workshop" className="block">
                  <Button variant="outline" className="w-full justify-start gap-3 h-12">
                    <Wrench className="h-5 w-5 text-primary" />
                    Mesa de Trabajo
                  </Button>
                </Link>
              </div>
            </div>

            {/* Performance Card */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="rounded-xl bg-success/10 p-2.5">
                  <TrendingUp className="h-5 w-5 text-success" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Rendimiento</h3>
                  <p className="text-xs text-muted-foreground">Este mes</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Tiempo promedio</span>
                  <span className="text-sm font-medium text-foreground">{dashboardStats.avgRepairTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Órdenes totales</span>
                  <span className="text-sm font-medium text-foreground">{dashboardStats.totalOrders}</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div 
                    className="h-full bg-success rounded-full transition-all duration-500"
                    style={{ width: '78%' }}
                  />
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  78% de órdenes completadas a tiempo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
