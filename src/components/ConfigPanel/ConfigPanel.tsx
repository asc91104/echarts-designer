import { useDroppable } from '@dnd-kit/core';
import { CHART_TYPE_LABELS, CHART_TYPES } from '../../types';
import type { ChartConfig, ChartType, FieldDef } from '../../types';
import { getDatasetById } from '../../data/datasets';
import { useDashboardStore } from '../../store/useDashboardStore';
import styles from './ConfigPanel.module.css';

interface FieldDropZoneProps {
  zoneId: string;
  label: string;
  fields: string[];
  datasetFields: FieldDef[];
  onRemove: (key: string) => void;
  multiple?: boolean;
}

function FieldDropZone({ zoneId, label, fields, datasetFields, onRemove, multiple }: FieldDropZoneProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: zoneId,
  });

  const fieldLabels = datasetFields.reduce(
    (acc, f) => {
      acc[f.key] = f.label;
      return acc;
    },
    {} as Record<string, string>
  );

  return (
    <div className={styles.dropZoneContainer}>
      <div className={styles.dropZoneLabel}>{label}</div>
      <div
        ref={setNodeRef}
        className={`${styles.dropZone} ${isOver ? styles.dropZoneOver : ''}`}
      >
        {fields.length === 0 ? (
          <span className={styles.dropHint}>拖曳欄位至此</span>
        ) : (
          <div className={styles.dropFields}>
            {fields.map((f) => (
              <span key={f} className={styles.dropField}>
                {fieldLabels[f] || f}
                <button
                  className={styles.removeBtn}
                  onClick={() => onRemove(f)}
                  title="移除"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface ConfigPanelProps {
  config: ChartConfig;
}

export default function ConfigPanel({ config }: ConfigPanelProps) {
  const updateChart = useDashboardStore((s) => s.updateChart);
  const datasets = useDashboardStore((s) => s.datasets);
  const dataset = getDatasetById(config.datasetId);
  const fields = dataset?.fields || [];

  const handleChartTypeChange = (type: ChartType) => {
    updateChart(config.id, { chartType: type });
  };

  const handleDatasetChange = (datasetId: string) => {
    const ds = getDatasetById(datasetId);
    const firstCatField = ds?.fields.find((f) => f.type === 'category');
    const firstNumField = ds?.fields.find((f) => f.type === 'numeric');
    updateChart(config.id, {
      datasetId,
      xField: firstCatField?.key || null,
      yFields: firstNumField ? [firstNumField.key] : [],
    });
  };

  const handleRemoveYField = (key: string) => {
    updateChart(config.id, {
      yFields: config.yFields.filter((f) => f !== key),
    });
  };

  return (
    <div className={styles.panel}>
      <div className={styles.section}>
        <div className={styles.sectionTitle}>圖表類型</div>
        <div className={styles.chartTypes}>
          {CHART_TYPES.map((type) => (
            <button
              key={type}
              className={`${styles.chartTypeBtn} ${config.chartType === type ? styles.active : ''}`}
              onClick={() => handleChartTypeChange(type)}
            >
              {CHART_TYPE_LABELS[type]}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>資料集</div>
        <select
          className={styles.select}
          value={config.datasetId}
          onChange={(e) => handleDatasetChange(e.target.value)}
        >
          {datasets.map((ds) => (
            <option key={ds.id} value={ds.id}>
              {ds.name}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>軸設定</div>
        <FieldDropZone
          zoneId={`x-drop-${config.id}`}
          label="X 軸"
          fields={config.xField ? [config.xField] : []}
          datasetFields={fields}
          onRemove={() => updateChart(config.id, { xField: null })}
        />
        <FieldDropZone
          zoneId={`y-drop-${config.id}`}
          label="Y 軸"
          fields={config.yFields}
          datasetFields={fields}
          onRemove={handleRemoveYField}
          multiple
        />
      </div>
    </div>
  );
}
