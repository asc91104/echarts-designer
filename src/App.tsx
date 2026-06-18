import { useCallback } from 'react';
import { DndContext, DragOverlay, useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import Dashboard from './components/Dashboard/Dashboard';
import FieldPool from './components/FieldPool/FieldPool';
import ConfigPanel from './components/ConfigPanel/ConfigPanel';
import { useDashboardStore } from './store/useDashboardStore';
import { getDatasetById } from './data/datasets';
import styles from './App.module.css';

export default function App() {
  const charts = useDashboardStore((s) => s.charts);
  const selectedChartId = useDashboardStore((s) => s.selectedChartId);
  const updateChart = useDashboardStore((s) => s.updateChart);
  const datasets = useDashboardStore((s) => s.datasets);
  const addChart = useDashboardStore((s) => s.addChart);

  const selectedChart = charts.find((c) => c.id === selectedChartId);
  const selectedDataset = selectedChart ? getDatasetById(selectedChart.datasetId) : null;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over || !selectedChart) return;

      const field = active.data.current?.field;
      if (!field) return;

      const dropId = String(over.id);

      if (dropId === `x-drop-${selectedChart.id}`) {
        updateChart(selectedChart.id, { xField: field.key });
      } else if (dropId === `y-drop-${selectedChart.id}`) {
        const alreadyHas = selectedChart.yFields.includes(field.key);
        if (!alreadyHas) {
          updateChart(selectedChart.id, { yFields: [...selectedChart.yFields, field.key] });
        }
      }
    },
    [selectedChart, updateChart]
  );

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className={styles.app}>
        <header className={styles.header}>
          <h1 className={styles.logo}>📊 ECharts 設計系統</h1>
          <button className={styles.addBtn} onClick={addChart}>
            + 新增圖表
          </button>
        </header>
        <div className={styles.body}>
          <aside className={styles.sidebar}>
            <h3 className={styles.sidebarTitle}>欄位池</h3>
            {selectedDataset ? (
              <FieldPool fields={selectedDataset.fields} />
            ) : (
              <div className={styles.noSelection}>請先建立或選擇圖表</div>
            )}
          </aside>
          <main className={styles.main}>
            <Dashboard />
          </main>
          <aside className={styles.configSidebar}>
            <h3 className={styles.sidebarTitle}>設定面板</h3>
            {selectedChart ? (
              <ConfigPanel key={selectedChart.id} config={selectedChart} />
            ) : (
              <div className={styles.noSelection}>請選擇一張圖表進行設定</div>
            )}
          </aside>
        </div>
      </div>
      <DragOverlay />
    </DndContext>
  );
}
