import CanvasElement from '../CanvasElement';
import { useDroppable } from '@dnd-kit/core';

export default function ContainerElement({ element, isSelected, onSelect }) {
  const { props } = element;
  const { setNodeRef, isOver } = useDroppable({
    id: `container-drop-${element.id}`,
    data: { parentId: element.id },
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        backgroundColor: isOver ? '#dbeafe' : props.backgroundColor,
        padding: props.padding,
        borderRadius: props.borderRadius,
        border: `${props.borderWidth}px solid ${isOver ? '#93c5fd' : props.borderColor}`,
        minHeight: props.minHeight,
        display: 'flex',
        flexDirection: props.direction,
        gap: props.gap,
        transition: 'background-color 0.15s, border-color 0.15s',
      }}
    >
      {(props.children || []).length === 0 ? (
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#9ca3af',
            fontSize: 13,
            pointerEvents: 'none',
          }}
        >
          Drop elements here
        </div>
      ) : (
        (props.children || []).map((child) => (
          <CanvasElement
            key={child.id}
            element={child}
            onSelect={onSelect}
          />
        ))
      )}
    </div>
  );
}
