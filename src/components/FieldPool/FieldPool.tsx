import { useDraggable } from '@dnd-kit/core';
import type { FieldDef } from '../../types';
import styles from './FieldPool.module.css';

interface DraggableFieldProps {
  field: FieldDef;
}

function DraggableField({ field }: DraggableFieldProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `field-${field.key}`,
    data: { field },
  });

  const style: React.CSSProperties = {
    transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
    opacity: isDragging ? 0.5 : 1,
  };

  const typeColors: Record<string, string> = {
    category: '#5470c6',
    numeric: '#91cc75',
    date: '#fac858',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={styles.field}
    >
      <span className={styles.dot} style={{ backgroundColor: typeColors[field.type] || '#999' }} />
      <span className={styles.label}>{field.label}</span>
      <span className={styles.type}>{field.type === 'category' ? '類別' : field.type === 'numeric' ? '數值' : '日期'}</span>
    </div>
  );
}

interface FieldPoolProps {
  fields: FieldDef[];
}

export default function FieldPool({ fields }: FieldPoolProps) {
  if (!fields || fields.length === 0) {
    return (
      <div className={styles.pool}>
        <div className={styles.title}>可用欄位</div>
        <div className={styles.empty}>請先選擇資料集</div>
      </div>
    );
  }

  return (
    <div className={styles.pool}>
      <div className={styles.title}>可用欄位</div>
      <div className={styles.hint}>拖曳欄位至 X/Y 軸放置區</div>
      <div className={styles.list}>
        {fields.map((field) => (
          <DraggableField key={field.key} field={field} />
        ))}
      </div>
    </div>
  );
}
