import React from 'react';
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import styles from './Chart.module.scss';
import { ChartProps } from '../../types';

type ChartType = 'line' | 'bar';

interface CustomTooltipProps {
    active?: boolean;
    payload?: Array<{
        name: string;
        value: number;
        color: string;
        payload: any;
    }>;
    label?: string;
}

export const Chart: React.FC<ChartProps> = ({ data, type = 'line' }) => {
    const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className={styles.customTooltip}>
                    <p className={styles.label}>{label}</p>
                    {payload.map((entry, index) => (
                        <p key={index} className={styles.value} style={{ color: entry.color }}>
                        {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString('ru-RU') : entry.value}
                        </p>
                    ))}
                </div>
            );
        }
    return null;
};

  const renderChart = (chartType: ChartType) => {
    switch(chartType) {
        case 'line':
            return (
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#667eea" 
                    name="Выручка (₽)"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                    />
                    <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="users" 
                    stroke="#4CAF50" 
                    name="Пользователи"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                    />
                    <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="conversion" 
                    stroke="#FF9800" 
                    name="Конверсия (%)"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                    />
                </LineChart>
            );
        case 'bar':
            return (
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar 
                    yAxisId="left"
                    dataKey="revenue" 
                    fill="#667eea" 
                    name="Выручка (₽)"
                    radius={[4, 4, 0, 0]}
                    />
                    <Bar 
                    yAxisId="right"
                    dataKey="users" 
                    fill="#4CAF50" 
                    name="Пользователи"
                    radius={[4, 4, 0, 0]}
                    />
                </BarChart>
            );
        default:
            return null;
        }
    };

  return (
        <div className={styles.chartContainer}>
            <h3 className={styles.title}>Динамика показателей</h3>
                <ResponsiveContainer width="100%" height={400}>
                    {renderChart(type)}
                </ResponsiveContainer>
        </div>
    );
};