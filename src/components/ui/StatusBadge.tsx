import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { 
  Clock, 
  Search, 
  Wrench, 
  Package, 
  CheckCircle2, 
  XCircle,
  AlertTriangle
} from "lucide-react";

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors",
  {
    variants: {
      status: {
        RECEPCION: "bg-info/10 text-info border border-info/20",
        DIAGNOSTICO: "bg-warning/10 text-warning border border-warning/20",
        REPARACION: "bg-primary/10 text-primary border border-primary/20",
        ESPERANDO_REPUESTOS: "bg-muted text-muted-foreground border border-border",
        LISTO: "bg-success/10 text-success border border-success/20",
        ENTREGADO: "bg-success/15 text-success border border-success/30",
        CANCELADO: "bg-destructive/10 text-destructive border border-destructive/20",
      },
    },
    defaultVariants: {
      status: "RECEPCION",
    },
  }
);

const statusIcons = {
  RECEPCION: Clock,
  DIAGNOSTICO: Search,
  REPARACION: Wrench,
  ESPERANDO_REPUESTOS: Package,
  LISTO: CheckCircle2,
  ENTREGADO: CheckCircle2,
  CANCELADO: XCircle,
};

const statusLabels = {
  RECEPCION: "Recepción",
  DIAGNOSTICO: "Diagnóstico",
  REPARACION: "En Reparación",
  ESPERANDO_REPUESTOS: "Esperando Repuestos",
  LISTO: "Listo para Entrega",
  ENTREGADO: "Entregado",
  CANCELADO: "Cancelado",
};

export type OrderStatus = keyof typeof statusLabels;

interface StatusBadgeProps extends VariantProps<typeof statusBadgeVariants> {
  status: OrderStatus;
  showIcon?: boolean;
  className?: string;
}

export function StatusBadge({ status, showIcon = true, className }: StatusBadgeProps) {
  const Icon = statusIcons[status];
  const label = statusLabels[status];

  return (
    <span className={cn(statusBadgeVariants({ status }), className)}>
      {showIcon && <Icon className="h-3 w-3" />}
      {label}
    </span>
  );
}

export { statusLabels, statusIcons };
