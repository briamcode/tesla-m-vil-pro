import { useState, useEffect, useRef } from 'react';
import { Search, X, Smartphone, User, FileText } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { StatusBadge, OrderStatus } from '@/components/ui/StatusBadge';

interface SearchResult {
  id: string;
  type: 'order' | 'client' | 'device';
  title: string;
  subtitle: string;
  status?: OrderStatus;
}

// Mock search results - replace with API call
const mockResults: SearchResult[] = [
  { id: 'ORD-001', type: 'order', title: 'ORD-001', subtitle: 'iPhone 13 Pro - Pantalla rota', status: 'REPARACION' },
  { id: 'ORD-002', type: 'order', title: 'ORD-002', subtitle: 'Samsung S22 - Batería', status: 'DIAGNOSTICO' },
  { id: 'CLI-001', type: 'client', title: 'Juan Pérez', subtitle: 'CC: 1234567890' },
  { id: 'DEV-001', type: 'device', title: 'iPhone 14 Pro Max', subtitle: 'IMEI: 353456789012345' },
];

export function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounced search
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    const timer = setTimeout(() => {
      // Filter mock results - replace with API call
      const filtered = mockResults.filter(
        (r) =>
          r.title.toLowerCase().includes(query.toLowerCase()) ||
          r.subtitle.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getIcon = (type: SearchResult['type']) => {
    switch (type) {
      case 'order':
        return FileText;
      case 'client':
        return User;
      case 'device':
        return Smartphone;
    }
  };

  return (
    <div ref={containerRef} className="relative w-80">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          placeholder="Buscar por IMEI, Cédula, Orden..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          className="pl-9 pr-16 h-10 bg-muted/50 border-transparent focus:border-primary focus:bg-background transition-colors"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-0.5 hover:bg-muted rounded"
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex h-5 items-center gap-0.5 rounded border border-border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground">
            <span className="text-xs">⌘</span>K
          </kbd>
        </div>
      </div>

      {/* Results Dropdown */}
      {isOpen && query && (
        <div className="absolute top-full mt-2 w-full rounded-xl border border-border bg-popover shadow-medium animate-fadeIn overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
          ) : results.length > 0 ? (
            <div className="max-h-80 overflow-y-auto">
              {results.map((result) => {
                const Icon = getIcon(result.type);
                return (
                  <button
                    key={result.id}
                    className="flex w-full items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors text-left"
                    onClick={() => {
                      setIsOpen(false);
                      setQuery('');
                      // Navigate to result
                    }}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {result.title}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {result.subtitle}
                      </p>
                    </div>
                    {result.status && <StatusBadge status={result.status} />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Search className="h-8 w-8 text-muted-foreground/50 mb-2" />
              <p className="text-sm text-muted-foreground">
                No se encontraron resultados
              </p>
              <p className="text-xs text-muted-foreground/70">
                Intenta con IMEI, Cédula o número de orden
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
