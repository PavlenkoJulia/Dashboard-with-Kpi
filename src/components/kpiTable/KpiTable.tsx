import React from 'react';
import styles from './KpiTable.module.scss';
import { KpiTableProps, KpiTableItem } from '../../types';

export const KpiTable: React.FC<KpiTableProps> = ({ data }) => {
    const getStatusClass = (status: KpiTableItem['status']): string => {
            switch(status) {
            case 'achieved': return styles.achieved;
            case 'at-risk': return styles.atRisk;
            default: return styles.inProgress;
        }
    };

    const getStatusText = (status: KpiTableItem['status']): string => {
            switch(status) {
            case 'achieved': return '✅ Достигнуто';
            case 'at-risk': return '⚠️ Риск';
            default: return '🔄 В процессе';
        }
    };

    return (
    <div className={styles.tableContainer}>
        <h3 className={styles.title}>Детализация KPI</h3>
        <div className={styles.tableWrapper}>
            <table className={styles.table}>
                <thead>
                    <tr>
                    <th>Метрика</th>
                    <th>Текущее</th>
                    <th>Предыдущее</th>
                    <th>Цель</th>
                    <th>Прогресс</th>
                    <th>Статус</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                    <tr key={item.id}>
                        <td className={styles.metric}>{item.metric}</td>
                        <td>{item.current}</td>
                        <td>{item.previous}</td>
                        <td>{item.target}</td>
                        <td>
                        <div className={styles.progressCell}>
                            <div className={styles.progressBar}>
                            <div 
                                className={styles.progressFill}
                                style={{ width: `${Math.min(item.progress, 100)}%` }}
                            />
                            </div>
                            <span className={styles.progressValue}>{item.progress}%</span>
                        </div>
                        </td>
                        <td>
                        <span className={`${styles.status} ${getStatusClass(item.status)}`}>
                            {getStatusText(item.status)}
                        </span>
                        </td>
                    </tr>
                    ))}
                </tbody>
            </table>
      </div>
    </div>
    );
};