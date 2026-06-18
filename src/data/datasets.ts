import type { Dataset } from '../types';

export const defaultDatasets: Dataset[] = [
  {
    id: 'sales',
    name: '月度銷售',
    fields: [
      { key: 'month', label: '月份', type: 'category' },
      { key: 'revenue', label: '營業額', type: 'numeric' },
      { key: 'cost', label: '成本', type: 'numeric' },
      { key: 'profit', label: '利潤', type: 'numeric' },
    ],
    rows: [
      { month: '一月', revenue: 12000, cost: 8000, profit: 4000 },
      { month: '二月', revenue: 15000, cost: 9500, profit: 5500 },
      { month: '三月', revenue: 13000, cost: 8500, profit: 4500 },
      { month: '四月', revenue: 18000, cost: 11000, profit: 7000 },
      { month: '五月', revenue: 22000, cost: 13000, profit: 9000 },
      { month: '六月', revenue: 25000, cost: 14000, profit: 11000 },
      { month: '七月', revenue: 21000, cost: 12500, profit: 8500 },
      { month: '八月', revenue: 19000, cost: 12000, profit: 7000 },
      { month: '九月', revenue: 23000, cost: 13500, profit: 9500 },
      { month: '十月', revenue: 20000, cost: 12000, profit: 8000 },
      { month: '十一月', revenue: 17000, cost: 10500, profit: 6500 },
      { month: '十二月', revenue: 28000, cost: 16000, profit: 12000 },
    ],
  },
  {
    id: 'categories',
    name: '產品類別',
    fields: [
      { key: 'category', label: '類別', type: 'category' },
      { key: 'sales', label: '銷量', type: 'numeric' },
      { key: 'growth', label: '成長率', type: 'numeric' },
    ],
    rows: [
      { category: '電子產品', sales: 45000, growth: 12.5 },
      { category: '服飾', sales: 28000, growth: -3.2 },
      { category: '食品', sales: 35000, growth: 8.7 },
      { category: '家居', sales: 22000, growth: 5.1 },
      { category: '圖書', sales: 15000, growth: 15.3 },
      { category: '運動用品', sales: 19000, growth: 10.8 },
    ],
  },
  {
    id: 'regions',
    name: '區域數據',
    fields: [
      { key: 'region', label: '區域', type: 'category' },
      { key: 'population', label: '人口 (萬)', type: 'numeric' },
      { key: 'gdp', label: 'GDP (億)', type: 'numeric' },
      { key: 'area', label: '面積 (萬km²)', type: 'numeric' },
    ],
    rows: [
      { region: '北部', population: 1200, gdp: 8500, area: 1.2 },
      { region: '中部', population: 800, gdp: 4200, area: 2.5 },
      { region: '南部', population: 950, gdp: 5600, area: 1.8 },
      { region: '東部', population: 150, gdp: 800, area: 3.2 },
      { region: '離島', population: 50, gdp: 200, area: 0.5 },
    ],
  },
  {
    id: 'temperature',
    name: '氣溫資料',
    fields: [
      { key: 'month', label: '月份', type: 'category' },
      { key: 'taipei', label: '台北', type: 'numeric' },
      { key: 'tokyo', label: '東京', type: 'numeric' },
      { key: 'newyork', label: '紐約', type: 'numeric' },
      { key: 'london', label: '倫敦', type: 'numeric' },
    ],
    rows: [
      { month: '一月', taipei: 16, tokyo: 5, newyork: 0, london: 4 },
      { month: '二月', taipei: 17, tokyo: 6, newyork: 2, london: 5 },
      { month: '三月', taipei: 19, tokyo: 10, newyork: 7, london: 8 },
      { month: '四月', taipei: 22, tokyo: 15, newyork: 13, london: 11 },
      { month: '五月', taipei: 25, tokyo: 20, newyork: 19, london: 15 },
      { month: '六月', taipei: 28, tokyo: 24, newyork: 24, london: 18 },
      { month: '七月', taipei: 30, tokyo: 28, newyork: 27, london: 20 },
      { month: '八月', taipei: 30, tokyo: 29, newyork: 26, london: 19 },
      { month: '九月', taipei: 28, tokyo: 25, newyork: 22, london: 16 },
      { month: '十月', taipei: 25, tokyo: 19, newyork: 16, london: 12 },
      { month: '十一月', taipei: 22, tokyo: 13, newyork: 9, london: 8 },
      { month: '十二月', taipei: 18, tokyo: 8, newyork: 3, london: 5 },
    ],
  },
];

export function getDatasetById(id: string): Dataset | undefined {
  return defaultDatasets.find((ds) => ds.id === id);
}

export function generateId(): string {
  return `chart-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
