import useLayoutStore from '../store/layoutStore';

export default function Toolbar() {
  const undo = useLayoutStore((s) => s.undo);
  const redo = useLayoutStore((s) => s.redo);
  const clearCanvas = useLayoutStore((s) => s.clearCanvas);
  const elements = useLayoutStore((s) => s.elements);
  const historyIndex = useLayoutStore((s) => s.historyIndex);
  const history = useLayoutStore((s) => s.history);

  const handleExport = () => {
    const json = JSON.stringify(elements, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'layout.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (re) => {
        try {
          const parsed = JSON.parse(re.target.result);
          useLayoutStore.setState({ elements: parsed, selectedId: null });
        } catch {
          alert('Invalid JSON file.');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  return (
    <div className="toolbar">
      <div className="toolbar-brand">
        <span className="toolbar-logo">⊞</span>
        <span className="toolbar-name">Layout Builder</span>
      </div>

      <div className="toolbar-actions">
        <button
          className="toolbar-btn"
          onClick={undo}
          disabled={historyIndex <= 0}
          title="Undo (Ctrl+Z)"
        >
          ↩ Undo
        </button>
        <button
          className="toolbar-btn"
          onClick={redo}
          disabled={historyIndex >= history.length - 1}
          title="Redo (Ctrl+Y)"
        >
          ↪ Redo
        </button>
        <div className="toolbar-divider" />
        <button className="toolbar-btn" onClick={handleImport} title="Import JSON">
          ⬆ Import
        </button>
        <button className="toolbar-btn" onClick={handleExport} title="Export JSON" disabled={elements.length === 0}>
          ⬇ Export
        </button>
        <div className="toolbar-divider" />
        <button
          className="toolbar-btn toolbar-btn--danger"
          onClick={() => {
            if (elements.length > 0 && confirm('Clear all elements?')) clearCanvas();
          }}
          disabled={elements.length === 0}
          title="Clear canvas"
        >
          ✕ Clear
        </button>
      </div>

      <div className="toolbar-info">
        {elements.length} element{elements.length !== 1 ? 's' : ''}
      </div>
    </div>
  );
}
