import * as echarts from 'echarts';
import type { ChartConfig, Dataset } from '../types';

const COLORS = [
  '#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de',
  '#3ba272', '#fc8452', '#9a60b4', '#ea7ccc',
];

function numericSort(rows: Record<string, any>[], field: string, direction: 'asc' | 'desc' = 'desc') {
  return [...rows].sort((a, b) =>
    direction === 'desc' ? b[field] - a[field] : a[field] - b[field]
  );
}

export function buildChartOption(chartConfig: ChartConfig, dataset: Dataset | undefined): echarts.EChartsOption {
  if (!dataset || !chartConfig.xField || chartConfig.yFields.length === 0) {
    return {
      title: { text: '請設定 X/Y 軸欄位', left: 'center', top: 'center', textStyle: { fontSize: 14, color: '#999' } },
      xAxis: { show: false },
      yAxis: { show: false },
      series: [],
    };
  }

  const { chartType, xField, yFields, colorField } = chartConfig;
  let rows = dataset.rows;

  const xFieldDef = dataset.fields.find((f) => f.key === xField);
  if (!xFieldDef) {
    return {
      title: { text: `欄位 "${xField}" 不存在`, left: 'center', top: 'center', textStyle: { fontSize: 14, color: '#999' } },
      xAxis: { show: false },
      yAxis: { show: false },
      series: [],
    };
  }

  if (chartType === 'pie') {
    const yField = yFields[0];
    if (!yField) {
      return {
        title: { text: '圓餅圖需選擇一個數值欄位', left: 'center', top: 'center', textStyle: { fontSize: 14, color: '#999' } },
        xAxis: { show: false },
        yAxis: { show: false },
        series: [],
      };
    }
    const sorted = numericSort(rows, yField, 'desc');
    return {
      tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
      color: COLORS,
      series: [
        {
          type: 'pie',
          radius: ['0%', '70%'],
          center: ['50%', '55%'],
          data: sorted.map((r) => ({
            name: String(r[xField]),
            value: r[yField],
          })),
          label: { show: true, formatter: '{b}\n{d}%' },
          emphasis: {
            label: { show: true, fontSize: 16, fontWeight: 'bold' },
            itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0,0,0,0.5)' },
          },
        },
      ],
    };
  }

  if (chartType === 'scatter') {
    const [xNumField, yNumField] = yFields;
    if (!xNumField || !yNumField) {
      return {
        title: { text: '散佈圖需選擇兩個數值欄位', left: 'center', top: 'center', textStyle: { fontSize: 14, color: '#999' } },
        xAxis: { show: false },
        yAxis: { show: false },
        series: [],
      };
    }
    return {
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => `${params.name}<br/>${xField}: ${params.value[0]}<br/>${yField}: ${params.value[1]}`,
      },
      color: COLORS,
      xAxis: { type: 'value', name: yNumField },
      yAxis: { type: 'value', name: xNumField },
      series: [
        {
          type: 'scatter',
          data: rows.map((r) => ({
            value: [r[yNumField], r[xNumField]],
            name: String(r[xField]),
          })),
          symbolSize: 10,
          emphasis: {
            itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.3)' },
          },
        },
      ],
    };
  }

  if (chartType === 'radar') {
    const indicators = yFields.map((f) => {
      const def = dataset.fields.find((d) => d.key === f);
      const values = rows.map((r) => r[f]).filter((v) => typeof v === 'number');
      const max = values.length > 0 ? Math.ceil(Math.max(...values) * 1.2) : 100;
      return { name: def?.label || f, max };
    });

    const radarData = rows.map((r) => ({
      value: yFields.map((f) => r[f] ?? 0),
      name: String(r[xField]),
    }));

    return {
      tooltip: { trigger: 'item' },
      color: COLORS,
      legend: { data: rows.map((r) => String(r[xField])), bottom: 0 },
      radar: { indicator: indicators, radius: '60%' },
      series: [
        {
          type: 'radar',
          data: radarData,
        },
      ],
    };
  }

  const xAxisType = xFieldDef.type === 'date' ? 'time' : 'category';
  const sortedRows = numericSort
    ? rows
    : rows;

  const seriesData = yFields.map((yField, index) => {
    const def = dataset.fields.find((d) => d.key === yField);
    const name = def?.label || yField;

    if (chartType === 'bar' || chartType === 'line' || chartType === 'area') {
      return {
        name,
        type: chartType === 'area' ? 'line' : chartType,
        data: sortedRows.map((r) => r[yField] ?? 0),
        smooth: chartType === 'area' || chartType === 'line',
        areaStyle: chartType === 'area' ? { opacity: 0.3 } : undefined,
        stack: undefined,
      };
    }
    return {
      name,
      type: 'bar' as const,
      data: sortedRows.map((r) => r[yField] ?? 0),
    };
  });

  return {
    tooltip: { trigger: 'axis' },
    legend: { data: seriesData.map((s) => s.name), bottom: 0 },
    color: COLORS,
    grid: { left: 60, right: 20, top: 40, bottom: 40 },
    xAxis: {
      type: xAxisType,
      data: xAxisType === 'category' ? sortedRows.map((r) => r[xField]) : undefined,
      axisLabel: { rotate: xAxisType === 'category' && sortedRows.length > 8 ? 45 : 0 },
    },
    yAxis: { type: 'value' },
    series: seriesData,
  };
}
