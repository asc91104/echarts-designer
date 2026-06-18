import { create } from 'zustand';
import type { ChartConfig, DashboardActions, DashboardLayoutItem, DashboardState, Dataset } from '../types';
import { defaultDatasets, generateId } from '../data/datasets';

const defaultChartConfig: () => ChartConfig = () => ({
  id: generateId(),
  title: '新圖表',
  chartType: 'bar',
  datasetId: 'sales',
  xField: 'month',
  yFields: ['revenue'],
});

const defaultLayout = (id: string): DashboardLayoutItem => ({
  i: id,
  x: 0,
  y: Infinity,
  w: 6,
  h: 5,
  minW: 3,
  minH: 4,
});

type Store = DashboardState & DashboardActions;

export const useDashboardStore = create<Store>((set) => {
  const firstId = generateId();
  return {
    charts: [{ ...defaultChartConfig(), id: firstId, title: '圖表 1' }],
    layouts: [defaultLayout(firstId)],
    selectedChartId: firstId,
    datasets: defaultDatasets,

    addChart: () =>
      set((state) => {
        const id = generateId();
        const count = state.charts.length + 1;
        const newChart: ChartConfig = {
          ...defaultChartConfig(),
          id,
          title: `圖表 ${count}`,
        };
        return {
          charts: [...state.charts, newChart],
          layouts: [...state.layouts, defaultLayout(id)],
          selectedChartId: id,
        };
      }),

    updateChart: (id, patch) =>
      set((state) => ({
        charts: state.charts.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      })),

    removeChart: (id) =>
      set((state) => {
        const charts = state.charts.filter((c) => c.id !== id);
        const layouts = state.layouts.filter((l) => l.i !== id);
        const selectedChartId =
          state.selectedChartId === id
            ? charts.length > 0
              ? charts[charts.length - 1].id
              : null
            : state.selectedChartId;
        return { charts, layouts, selectedChartId };
      }),

    selectChart: (id) => set({ selectedChartId: id }),

    updateLayouts: (layouts) => set({ layouts }),

    setDatasets: (datasets) => set({ datasets }),
  };
});
