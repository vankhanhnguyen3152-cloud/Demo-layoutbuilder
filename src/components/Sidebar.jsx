import { useDraggable } from '@dnd-kit/core';

const ELEMENT_GROUPS = [
  {
    label: 'Typography',
    items: [
      { type: 'heading', icon: 'H', label: 'Heading' },
      { type: 'text', icon: 'T', label: 'Text' },
    ],
  },
  {
    label: 'Media',
    items: [
      { type: 'image', icon: '🖼', label: 'Image' },
      { type: 'divider', icon: '—', label: 'Divider' },
      { type: 'spacer', icon: '↕', label: 'Spacer' },
    ],
  },
  {
    label: 'Interactive',
    items: [
      { type: 'button', icon: '⬜', label: 'Button' },
    ],
  },
  {
    label: 'Layout',
    items: [
      { type: 'container', icon: '□', label: 'Container' },
      { type: 'columns', icon: '⫾', label: 'Columns' },
    ],
  },
];

function DraggableTile({ type, icon, label }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `sidebar-${type}`,
    data: { fromSidebar: true, type },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={{ opacity: isDragging ? 0.4 : 1 }}
      className="sidebar-tile"
      title={label}
    >
      <span className="sidebar-tile-icon">{icon}</span>
      <span className="sidebar-tile-label">{label}</span>
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Elements</h2>
        <p>Drag onto the canvas</p>
      </div>
      <div className="sidebar-content">
        {ELEMENT_GROUPS.map((group) => (
          <div key={group.label} className="sidebar-group">
            <div className="sidebar-group-label">{group.label}</div>
            <div className="sidebar-tiles">
              {group.items.map((item) => (
                <DraggableTile key={item.type} {...item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
