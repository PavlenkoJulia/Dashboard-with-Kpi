export interface KpiMetric {
  id: number;
  title: string;
  value: number;
  unit: string;
  target: number;
  change: number;
  trend: 'up' | 'down';
  category: 'financial' | 'users' | 'performance';
}

export interface KpiHistoryItem {
  month: string;
  revenue: number;
  users: number;
  conversion: number;
}

export interface KpiTableItem {
  id: number;
  metric: string;
  current: string;
  previous: string;
  target: string;
  progress: number;
  status: 'achieved' | 'in-progress' | 'at-risk';
}

export interface Category {
  name: string;
  color: string;
  icon: string;
}

export interface Categories {
  financial: Category;
  users: Category;
  performance: Category;
}

export interface HeaderProps {
  title: string;
  lastUpdate?: string;
}

export interface KpiCardProps {
  title: string;
  value: number;
  unit: string;
  change: number;
  trend: 'up' | 'down';
  target: number;
}

export interface KpiTableProps {
  data: KpiTableItem[];
}

export interface ChartProps {
  data: KpiHistoryItem[];
  type?: 'line' | 'bar';
}