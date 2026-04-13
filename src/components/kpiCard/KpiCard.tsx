import React from 'react';
import styles from './KpiCard.module.scss';
import { KpiCardProps } from '../../types';

export const KpiCard: React.FC<KpiCardProps> = ({ 
    title, 
    value, 
    unit, 
    change, 
    trend, 
    target 
}) => {
    const formatValue = (val: number): string => {
        if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
        if (val >= 1000) return val.toLocaleString('ru-RU');
        return val.toFixed(1);
    };

    const progressPercent = Math.min((value / target) * 100, 100);
    const changeAbs = Math.abs(change);

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h3 className={styles.title}>{title}</h3>
                <div className={`${styles.trend} ${styles[trend]}`}>
                {trend === 'up' ? '▲' : '▼'} {changeAbs}%
                </div>
            </div>
            
            <div className={styles.value}>
                {formatValue(value)} <span className={styles.unit}>{unit}</span>
            </div>
            
            <div className={styles.footer}>
                <div className={styles.target}>
                Цель: {formatValue(target)} {unit}
                </div>
                <div className={styles.progress}>
                <div 
                    className={styles.progressBar} 
                    style={{ width: `${progressPercent}%` }}
                />
                </div>
            </div>
        </div>
    );
};