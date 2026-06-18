export type ChartType = 'bar' | 'line' | 'pie' | 'scatter' | 'area' | 'radar';

export const CHART_TYPE_LABELS: Record<ChartType, string> = {
  bar: '長條圖',
  line: '折線圖',
  pie: '圓餅圖',
  scatter: '散佈圖',
  area: '區域圖',
  radar: '雷達圖',
};

export const CHART_TYPES: ChartType[] = ['bar', 'line', 'pie', 'scatter', 'area', 'radar'];

export type FieldType = 'category' | 'numeric' | 'date';

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
}

export interface Dataset {
  id: string;
  name: string;
  fields: FieldDef[];
  rows: Record<string, any>[];
}

export interface ChartConfig {
  id: string;
  title: string;
  chartType: ChartType;
  datasetId: string;
  xField: string | null;
  yFields: string[];
  colorField?: string;
  sortBy?: string;
  limit?: number;
}

export interface DashboardLayoutItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
}

export interface DashboardState {
  charts: ChartConfig[];
  layouts: DashboardLayoutItem[];
  selectedChartId: string | null;
  datasets: Dataset[];
}

export interface DashboardActions {
  addChart: () => void;
  updateChart: (id: string, patch: Partial<ChartConfig>) => void;
  removeChart: (id: string) => void;
  selectChart: (id: string | null) => void;
  updateLayouts: (layouts: DashboardLayoutItem[]) => void;
  setDatasets: (datasets: Dataset[]) => void;
}
