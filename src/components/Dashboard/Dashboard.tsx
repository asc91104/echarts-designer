import { useRef, useState, useEffect, useCallback } from 'react';
import GridLayout from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import ChartCard from '../ChartCard/ChartCard';
import { useDashboardStore } from '../../store/useDashboardStore';
import { getDatasetById } from '../../data/datasets';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1200);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setWidth(entry.contentRect.width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const charts = useDashboardStore((s) => s.charts);
  const layouts = useDashboardStore((s) => s.layouts);
  const selectedChartId = useDashboardStore((s) => s.selectedChartId);
  const selectChart = useDashboardStore((s) => s.selectChart);
  const updateLayouts = useDashboardStore((s) => s.updateLayouts);
  const addChart = useDashboardStore((s) => s.addChart);

  const onLayoutChange = useCallback(
    (layout: GridLayout.Layout[]) => {
      const items = layout.map((l) => ({
        i: l.i,
        x: l.x,
        y: l.y,
        w: l.w,
        h: l.h,
      }));
      updateLayouts(items);
    },
    [updateLayouts]
  );

  return (
    <div className={styles.dashboard} ref={containerRef}>
      {charts.length === 0 ? (
        <div className={styles.empty}>
          <p>尚無圖表</p>
          <button className={styles.addBtn} onClick={addChart}>
            + 新增圖表
          </button>
        </div>
      ) : (
        <>
          <GridLayout
            className="layout"
            layout={layouts}
            cols={12}
            rowHeight={20}
            width={width}
            onLayoutChange={onLayoutChange}
            draggableHandle={`.${styles.dragHandle}`}
            isResizable
            resizeHandles={['se', 's', 'e']}
            compactType="vertical"
          >
            {charts.map((chart) => {
              const dataset = getDatasetById(chart.datasetId);
              return (
                <div key={chart.id} className={styles.gridItem}>
                  <div className={styles.dragHandle} />
                  <ChartCard
                    chart={chart}
                    dataset={dataset}
                    isSelected={selectedChartId === chart.id}
                    onSelect={() => selectChart(chart.id)}
                  />
                </div>
              );
            })}
          </GridLayout>
          <button className={styles.addChartBtn} onClick={addChart}>
            + 新增圖表
          </button>
        </>
      )}
    </div>
  );
}
