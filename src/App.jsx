import { useState, useEffect } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import useLayoutStore from './store/layoutStore';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import PropertiesPanel from './components/PropertiesPanel';
import Toolbar from './components/Toolbar';
import './App.css';

function DragOverlayContent({ type }) {
  if (!type) return null;
  return (
    <div className="drag-overlay-pill">
      + {type}
    </div>
  );
}

export default function App() {
  const elements = useLayoutStore((s) => s.elements);
  const addElement = useLayoutStore((s) => s.addElement);
  const reorderElements = useLayoutStore((s) => s.reorderElements);
  const undo = useLayoutStore((s) => s.undo);
  const redo = useLayoutStore((s) => s.redo);
  const [activeType, setActiveType] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      }
      if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === 'y' || (e.key === 'z' && e.shiftKey))
      ) {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [undo, redo]);

  const handleDragStart = (event) => {
    setActiveType(event.active.data.current?.type ?? null);
  };

  const handleDragEnd = (event) => {
    setActiveType(null);
    const { active, over } = event;
    if (!over) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    if (activeData?.fromSidebar) {
      const type = activeData.type;

      // Dropped into a container or column drop zone
      if (overData?.parentId !== undefined) {
        addElement(type, overData.parentId, overData.columnIndex ?? null);
        return;
      }

      // Dropped on canvas root or any canvas element
      addElement(type);
      return;
    }

    // Reorder top-level canvas elements
    if (activeData?.fromCanvas) {
      const oldIndex = elements.findIndex((el) => el.id === active.id);
      const newIndex = elements.findIndex((el) => el.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        reorderElements(arrayMove(elements, oldIndex, newIndex));
      }
    }
  };

  const handleDragCancel = () => setActiveType(null);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="app-layout">
        <Toolbar />
        <div className="app-body">
          <Sidebar />
          <Canvas />
          <PropertiesPanel />
        </div>
      </div>
      <DragOverlay dropAnimation={{ duration: 150, easing: 'ease' }}>
        {activeType ? <DragOverlayContent type={activeType} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
