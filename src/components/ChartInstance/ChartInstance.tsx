import { useMemo } from 'react';
import ReactEChartsCore from 'echarts-for-react';
import type { ChartConfig, Dataset } from '../../types';
import { buildChartOption } from '../../utils/chartOptions';

interface ChartInstanceProps {
  config: ChartConfig;
  dataset: Dataset | undefined;
}

export default function ChartInstance({ config, dataset }: ChartInstanceProps) {
  const option = useMemo(() => buildChartOption(config, dataset), [config, dataset]);

  return (
    <ReactEChartsCore
      option={option}
      style={{ height: '100%', width: '100%' }}
      notMerge
      lazyUpdate
    />
  );
}
