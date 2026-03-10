import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import useLayoutStore from '../store/layoutStore';
import CanvasElement from './CanvasElement';

export default function Canvas() {
  const elements = useLayoutStore((s) => s.elements);
  const selectedId = useLayoutStore((s) => s.selectedId);
  const selectElement = useLayoutStore((s) => s.selectElement);

  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas-root',
    data: { isRoot: true },
  });

  const handleCanvasClick = () => {
    selectElement(null);
  };

  return (
    <div className="canvas-wrapper" onClick={handleCanvasClick}>
      <div className="canvas-page-label">Canvas</div>

      <div
        ref={setNodeRef}
        className={`canvas ${isOver ? 'canvas--over' : ''} ${elements.length === 0 ? 'canvas--empty' : ''}`}
      >
        {elements.length === 0 ? (
          <div className="canvas-empty-state">
            <div className="canvas-empty-icon">⊕</div>
            <p>Drag elements from the sidebar</p>
            <p className="canvas-empty-sub">to start building your layout</p>
          </div>
        ) : (
          <SortableContext
            items={elements.map((el) => el.id)}
            strategy={verticalListSortingStrategy}
          >
            {elements.map((element) => (
              <CanvasElement
                key={element.id}
                element={element}
                onSelect={(id) => selectElement(id)}
              />
            ))}
          </SortableContext>
        )}
      </div>
    </div>
  );
}
