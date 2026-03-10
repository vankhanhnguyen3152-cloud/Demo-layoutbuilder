import CanvasElement from '../CanvasElement';
import { useDroppable } from '@dnd-kit/core';

function ColumnDrop({ element, columnIndex, children }) {
  const { setNodeRef, isOver } = useDroppable({
    id: `column-drop-${element.id}-${columnIndex}`,
    data: { parentId: element.id, columnIndex },
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        flex: 1,
        minHeight: 80,
        padding: 8,
        borderRadius: 6,
        border: `2px dashed ${isOver ? '#93c5fd' : '#d1d5db'}`,
        backgroundColor: isOver ? '#eff6ff' : 'transparent',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        transition: 'background-color 0.15s, border-color 0.15s',
      }}
    >
      {children.length === 0 ? (
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#9ca3af',
            fontSize: 12,
            pointerEvents: 'none',
          }}
        >
          Drop here
        </div>
      ) : (
        children.map((child) => (
          <CanvasElement key={child.id} element={child} />
        ))
      )}
    </div>
  );
}

export default function ColumnsElement({ element }) {
  const { props } = element;
  const colCount = props.columns || 2;
  const colChildren = props.children || Array.from({ length: colCount }, () => []);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${colCount}, 1fr)`,
        gap: props.gap,
        padding: props.padding,
      }}
    >
      {Array.from({ length: colCount }).map((_, i) => (
        <ColumnDrop key={i} element={element} columnIndex={i} children={colChildren[i] || []}>
        </ColumnDrop>
      ))}
    </div>
  );
}
