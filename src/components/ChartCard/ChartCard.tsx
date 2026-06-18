import { useCallback } from 'react';
import type { ChartConfig, Dataset } from '../../types';
import ChartInstance from '../ChartInstance/ChartInstance';
import { useDashboardStore } from '../../store/useDashboardStore';
import styles from './ChartCard.module.css';

interface ChartToolbarProps {
  chart: ChartConfig;
  onSelect: () => void;
  isSelected: boolean;
}

function ChartToolbar({ chart, onSelect, isSelected }: ChartToolbarProps) {
  const removeChart = useDashboardStore((s) => s.removeChart);
  const updateChart = useDashboardStore((s) => s.updateChart);

  return (
    <div className={`${styles.toolbar} ${isSelected ? styles.toolbarSelected : ''}`} onClick={onSelect}>
      <input
        className={styles.titleInput}
        value={chart.title}
        onChange={(e) => updateChart(chart.id, { title: e.target.value })}
        onClick={(e) => e.stopPropagation()}
      />
      <div className={styles.actions}>
        <button className={styles.actionBtn} title="複製" onClick={(e) => { e.stopPropagation(); }}>
          ⧉
        </button>
        <button
          className={styles.actionBtn}
          title="刪除"
          onClick={(e) => {
            e.stopPropagation();
            removeChart(chart.id);
          }}
        >
          🗑
        </button>
      </div>
    </div>
  );
}

interface ChartCardProps {
  chart: ChartConfig;
  dataset: Dataset | undefined;
  isSelected: boolean;
  onSelect: () => void;
}

export default function ChartCard({ chart, dataset, isSelected, onSelect }: ChartCardProps) {
  return (
    <div className={`${styles.card} ${isSelected ? styles.selected : ''}`}>
      <ChartToolbar chart={chart} onSelect={onSelect} isSelected={isSelected} />
      <div className={styles.chartArea}>
        <ChartInstance config={chart} dataset={dataset} />
      </div>
    </div>
  );
}
