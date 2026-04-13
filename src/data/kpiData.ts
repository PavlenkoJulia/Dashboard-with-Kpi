import { KpiMetric, KpiHistoryItem, KpiTableItem, Categories } from '../types';

export const kpiMetrics: KpiMetric[] = [
  {
    id: 1,
    title: "Выручка",
    value: 1245000,
    unit: "₽",
    target: 1500000,
    change: 8.5,
    trend: "up",
    category: "financial"
  },
  {
    id: 2,
    title: "Новые пользователи",
    value: 342,
    unit: "чел",
    target: 400,
    change: 12.3,
    trend: "up",
    category: "users"
  },
  {
    id: 3,
    title: "Конверсия",
    value: 24.8,
    unit: "%",
    target: 30,
    change: -2.1,
    trend: "down",
    category: "performance"
  },
  {
    id: 4,
    title: "Средний чек",
    value: 3640,
    unit: "₽",
    target: 3500,
    change: 4.2,
    trend: "up",
    category: "financial"
  },
  {
    id: 5,
    title: "Удержание (Day 7)",
    value: 68.5,
    unit: "%",
    target: 75,
    change: 3.8,
    trend: "up",
    category: "users"
  },
  {
    id: 6,
    title: "Время на сайте",
    value: 4.2,
    unit: "мин",
    target: 5,
    change: -0.5,
    trend: "down",
    category: "performance"
  }
];

export const kpiHistory: KpiHistoryItem[] = [
  { month: "Янв", revenue: 980000, users: 245, conversion: 22.1 },
  { month: "Фев", revenue: 1050000, users: 278, conversion: 22.8 },
  { month: "Мар", revenue: 1120000, users: 298, conversion: 23.4 },
  { month: "Апр", revenue: 1080000, users: 289, conversion: 23.1 },
  { month: "Май", revenue: 1150000, users: 312, conversion: 23.9 },
  { month: "Июн", revenue: 1245000, users: 342, conversion: 24.8 }
];

export const kpiTableData: KpiTableItem[] = [
  {
    id: 1,
    metric: "Выручка",
    current: "1,245,000 ₽",
    previous: "1,150,000 ₽",
    target: "1,500,000 ₽",
    progress: 83,
    status: "in-progress"
  },
  {
    id: 2,
    metric: "Новые пользователи",
    current: "342",
    previous: "312",
    target: "400",
    progress: 85.5,
    status: "in-progress"
  },
  {
    id: 3,
    metric: "Конверсия",
    current: "24.8%",
    previous: "23.9%",
    target: "30%",
    progress: 82.7,
    status: "in-progress"
  },
  {
    id: 4,
    metric: "Средний чек",
    current: "3,640 ₽",
    previous: "3,500 ₽",
    target: "3,500 ₽",
    progress: 104,
    status: "achieved"
  },
  {
    id: 5,
    metric: "Удержание",
    current: "68.5%",
    previous: "64.7%",
    target: "75%",
    progress: 91.3,
    status: "in-progress"
  },
  {
    id: 6,
    metric: "Время на сайте",
    current: "4.2 мин",
    previous: "4.7 мин",
    target: "5 мин",
    progress: 84,
    status: "at-risk"
  }
];

export const categories: Categories = {
  financial: { name: "Финансы", color: "#4CAF50", icon: "💰" },
  users: { name: "Пользователи", color: "#2196F3", icon: "👥" },
  performance: { name: "Эффективность", color: "#FF9800", icon: "📊" }
};