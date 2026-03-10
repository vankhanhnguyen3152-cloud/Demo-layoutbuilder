import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import useLayoutStore from '../store/layoutStore';
import TextElement from './elements/TextElement';
import HeadingElement from './elements/HeadingElement';
import ButtonElement from './elements/ButtonElement';
import ImageElement from './elements/ImageElement';
import DividerElement from './elements/DividerElement';
import SpacerElement from './elements/SpacerElement';
import ContainerElement from './elements/ContainerElement';
import ColumnsElement from './elements/ColumnsElement';

const ELEMENT_MAP = {
  text: TextElement,
  heading: HeadingElement,
  button: ButtonElement,
  image: ImageElement,
  divider: DividerElement,
  spacer: SpacerElement,
};

export default function CanvasElement({ element, onSelect }) {
  const selectedId = useLayoutStore((s) => s.selectedId);
  const selectElement = useLayoutStore((s) => s.selectElement);
  const removeElement = useLayoutStore((s) => s.removeElement);

  const isSelected = selectedId === element.id;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: element.id,
    data: { fromCanvas: true, type: element.type },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : 1,
    position: 'relative',
  };

  const handleSelect = (e) => {
    e.stopPropagation();
    selectElement(element.id);
    onSelect && onSelect(element.id);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    removeElement(element.id);
  };

  const renderContent = () => {
    if (element.type === 'container') {
      return (
        <ContainerElement
          element={element}
          isSelected={isSelected}
          onSelect={onSelect}
        />
      );
    }
    if (element.type === 'columns') {
      return <ColumnsElement element={element} onSelect={onSelect} />;
    }
    const Component = ELEMENT_MAP[element.type];
    if (!Component) return <div>Unknown element: {element.type}</div>;
    return <Component props={element.props} isSelected={isSelected} />;
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={handleSelect}
      className={`canvas-element ${isSelected ? 'canvas-element--selected' : ''}`}
    >
      {/* Drag handle */}
      <div
        {...attributes}
        {...listeners}
        className="drag-handle"
        title="Drag to reorder"
        onClick={(e) => e.stopPropagation()}
      >
        ⠿
      </div>

      {/* Delete button */}
      {isSelected && (
        <button
          className="delete-btn"
          onClick={handleDelete}
          title="Delete element"
        >
          ✕
        </button>
      )}

      {/* Type label */}
      {isSelected && (
        <div className="element-type-label">{element.type}</div>
      )}

      {renderContent()}
    </div>
  );
}
