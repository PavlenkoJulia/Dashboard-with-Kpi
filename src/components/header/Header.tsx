import React from 'react';
import styles from './Header.module.scss';
import { HeaderProps } from '../../types';

export const Header: React.FC<HeaderProps> = ({ title, lastUpdate }) => {
    const defaultDate = new Date().toLocaleDateString('ru-RU');
    
    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <span className={styles.icon}>📈</span>
                <h1>{title}</h1>
            </div>
            <div className={styles.info}>
                <span className={styles.date}>
                Последнее обновление: {lastUpdate || defaultDate}
                </span>
            </div>
        </header>
    );
};