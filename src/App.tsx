import React, { useState, useEffect } from 'react';
import { Header } from './components/header/Header';
import { KpiCard } from './components/kpiCard/KpiCard';
import { KpiTable } from './components/kpiTable/KpiTable';
import { Chart } from './components/chart/Chart';
import { kpiMetrics, kpiHistory, kpiTableData } from './data/kpiData';
import styles from './App.module.scss';

type ChartType = 'line' | 'bar';

const App: React.FC = () => {
  const [metrics] = useState(kpiMetrics);
  const [chartType, setChartType] = useState<ChartType>('line');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
      console.log('Дашборд загружен');
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  const handleChartTypeChange = (type: ChartType) => {
    setChartType(type);
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Загрузка дашборда...</p>
      </div>
    );
  }

  return (
    <div className={styles.app}>
      <div className={styles.container}>
        <Header 
          title="KPI Дашборд" 
          lastUpdate={new Date().toLocaleDateString('ru-RU')}
        />
        
        <div className={styles.controls}>
          <button 
            className={`${styles.btn} ${chartType === 'line' ? styles.active : ''}`}
            onClick={() => handleChartTypeChange('line')}
          >
            📈 Линейный график
          </button>
          <button 
            className={`${styles.btn} ${chartType === 'bar' ? styles.active : ''}`}
            onClick={() => handleChartTypeChange('bar')}
          >
            📊 Столбчатая диаграмма
          </button>
        </div>

        <Chart data={kpiHistory} type={chartType} />
        
        <div className={styles.grid}>
          {metrics.map(metric => (
            <KpiCard
              key={metric.id}
              title={metric.title}
              value={metric.value}
              unit={metric.unit}
              change={metric.change}
              trend={metric.trend}
              target={metric.target}
            />
          ))}
        </div>
        
        <KpiTable data={kpiTableData} />
      </div>
    </div>
  );
};

export default App;