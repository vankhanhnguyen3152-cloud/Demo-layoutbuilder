import useLayoutStore from '../store/layoutStore';

function Field({ label, children }) {
  return (
    <div className="prop-field">
      <label className="prop-label">{label}</label>
      {children}
    </div>
  );
}

function TextInput({ value, onChange, placeholder }) {
  return (
    <input
      type="text"
      className="prop-input"
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
}

function NumberInput({ value, onChange, min, max, step = 1 }) {
  return (
    <input
      type="number"
      className="prop-input prop-input--number"
      value={value ?? 0}
      onChange={(e) => onChange(Number(e.target.value))}
      min={min}
      max={max}
      step={step}
    />
  );
}

function ColorInput({ value, onChange }) {
  return (
    <div className="prop-color-row">
      <input
        type="color"
        className="prop-color"
        value={value ?? '#000000'}
        onChange={(e) => onChange(e.target.value)}
      />
      <input
        type="text"
        className="prop-input"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function SelectInput({ value, onChange, options }) {
  return (
    <select
      className="prop-select"
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

function RangeInput({ value, onChange, min, max, step = 1 }) {
  return (
    <div className="prop-range-row">
      <input
        type="range"
        className="prop-range"
        value={value ?? 0}
        onChange={(e) => onChange(Number(e.target.value))}
        min={min}
        max={max}
        step={step}
      />
      <span className="prop-range-val">{value ?? 0}</span>
    </div>
  );
}

function TextProps({ props, update }) {
  return (
    <>
      <Field label="Content">
        <textarea
          className="prop-textarea"
          value={props.content ?? ''}
          onChange={(e) => update({ content: e.target.value })}
          rows={3}
        />
      </Field>
      <Field label="Font Size (px)">
        <RangeInput value={props.fontSize} onChange={(v) => update({ fontSize: v })} min={8} max={96} />
      </Field>
      <Field label="Font Weight">
        <SelectInput
          value={props.fontWeight}
          onChange={(v) => update({ fontWeight: v })}
          options={[
            { value: 'normal', label: 'Normal' },
            { value: '500', label: 'Medium' },
            { value: '600', label: 'Semibold' },
            { value: 'bold', label: 'Bold' },
          ]}
        />
      </Field>
      <Field label="Color">
        <ColorInput value={props.color} onChange={(v) => update({ color: v })} />
      </Field>
      <Field label="Text Align">
        <div className="prop-align-group">
          {['left', 'center', 'right', 'justify'].map((a) => (
            <button
              key={a}
              className={`prop-align-btn ${props.textAlign === a ? 'active' : ''}`}
              onClick={() => update({ textAlign: a })}
              title={a}
            >
              {a === 'left' ? '⬛' : a === 'center' ? '▬' : a === 'right' ? '▪' : '≡'}
            </button>
          ))}
        </div>
      </Field>
      <Field label="Padding (px)">
        <RangeInput value={props.padding} onChange={(v) => update({ padding: v })} min={0} max={64} />
      </Field>
    </>
  );
}

function ButtonProps({ props, update }) {
  return (
    <>
      <Field label="Label">
        <TextInput value={props.label} onChange={(v) => update({ label: v })} />
      </Field>
      <Field label="Background Color">
        <ColorInput value={props.backgroundColor} onChange={(v) => update({ backgroundColor: v })} />
      </Field>
      <Field label="Text Color">
        <ColorInput value={props.color} onChange={(v) => update({ color: v })} />
      </Field>
      <Field label="Font Size (px)">
        <RangeInput value={props.fontSize} onChange={(v) => update({ fontSize: v })} min={10} max={48} />
      </Field>
      <Field label="Border Radius (px)">
        <RangeInput value={props.borderRadius} onChange={(v) => update({ borderRadius: v })} min={0} max={40} />
      </Field>
      <Field label="Vertical Padding (px)">
        <RangeInput value={props.padding} onChange={(v) => update({ padding: v })} min={0} max={40} />
      </Field>
      <Field label="Horizontal Padding (px)">
        <RangeInput value={props.paddingX} onChange={(v) => update({ paddingX: v })} min={0} max={80} />
      </Field>
    </>
  );
}

function ImageProps({ props, update }) {
  return (
    <>
      <Field label="Image URL">
        <TextInput value={props.src} onChange={(v) => update({ src: v })} placeholder="https://..." />
      </Field>
      <Field label="Alt Text">
        <TextInput value={props.alt} onChange={(v) => update({ alt: v })} placeholder="Image description" />
      </Field>
      <Field label="Max Width (px)">
        <NumberInput value={props.width} onChange={(v) => update({ width: v })} min={50} max={1200} step={10} />
      </Field>
      <Field label="Height (px)">
        <NumberInput value={props.height} onChange={(v) => update({ height: v })} min={50} max={800} step={10} />
      </Field>
      <Field label="Object Fit">
        <SelectInput
          value={props.objectFit}
          onChange={(v) => update({ objectFit: v })}
          options={[
            { value: 'cover', label: 'Cover' },
            { value: 'contain', label: 'Contain' },
            { value: 'fill', label: 'Fill' },
            { value: 'none', label: 'None' },
          ]}
        />
      </Field>
      <Field label="Border Radius (px)">
        <RangeInput value={props.borderRadius} onChange={(v) => update({ borderRadius: v })} min={0} max={100} />
      </Field>
    </>
  );
}

function DividerProps({ props, update }) {
  return (
    <>
      <Field label="Color">
        <ColorInput value={props.color} onChange={(v) => update({ color: v })} />
      </Field>
      <Field label="Thickness (px)">
        <RangeInput value={props.thickness} onChange={(v) => update({ thickness: v })} min={1} max={16} />
      </Field>
      <Field label="Vertical Margin (px)">
        <RangeInput value={props.marginY} onChange={(v) => update({ marginY: v })} min={0} max={64} />
      </Field>
    </>
  );
}

function SpacerProps({ props, update }) {
  return (
    <Field label="Height (px)">
      <RangeInput value={props.height} onChange={(v) => update({ height: v })} min={8} max={200} />
    </Field>
  );
}

function ContainerProps({ props, update }) {
  return (
    <>
      <Field label="Background Color">
        <ColorInput value={props.backgroundColor} onChange={(v) => update({ backgroundColor: v })} />
      </Field>
      <Field label="Padding (px)">
        <RangeInput value={props.padding} onChange={(v) => update({ padding: v })} min={0} max={80} />
      </Field>
      <Field label="Border Radius (px)">
        <RangeInput value={props.borderRadius} onChange={(v) => update({ borderRadius: v })} min={0} max={40} />
      </Field>
      <Field label="Border Width (px)">
        <RangeInput value={props.borderWidth} onChange={(v) => update({ borderWidth: v })} min={0} max={8} />
      </Field>
      <Field label="Border Color">
        <ColorInput value={props.borderColor} onChange={(v) => update({ borderColor: v })} />
      </Field>
      <Field label="Min Height (px)">
        <NumberInput value={props.minHeight} onChange={(v) => update({ minHeight: v })} min={40} max={600} />
      </Field>
      <Field label="Direction">
        <SelectInput
          value={props.direction}
          onChange={(v) => update({ direction: v })}
          options={[
            { value: 'column', label: 'Column (vertical)' },
            { value: 'row', label: 'Row (horizontal)' },
          ]}
        />
      </Field>
      <Field label="Gap (px)">
        <RangeInput value={props.gap} onChange={(v) => update({ gap: v })} min={0} max={48} />
      </Field>
    </>
  );
}

function ColumnsProps({ props, update }) {
  return (
    <>
      <Field label="Number of Columns">
        <SelectInput
          value={String(props.columns)}
          onChange={(v) => update({ columns: Number(v) })}
          options={[
            { value: '2', label: '2 Columns' },
            { value: '3', label: '3 Columns' },
            { value: '4', label: '4 Columns' },
          ]}
        />
      </Field>
      <Field label="Gap (px)">
        <RangeInput value={props.gap} onChange={(v) => update({ gap: v })} min={0} max={48} />
      </Field>
      <Field label="Padding (px)">
        <RangeInput value={props.padding} onChange={(v) => update({ padding: v })} min={0} max={48} />
      </Field>
    </>
  );
}

const PROPS_MAP = {
  text: TextProps,
  heading: TextProps,
  button: ButtonProps,
  image: ImageProps,
  divider: DividerProps,
  spacer: SpacerProps,
  container: ContainerProps,
  columns: ColumnsProps,
};

function findElement(elements, id) {
  for (const el of elements) {
    if (el.id === id) return el;
    if (el.type === 'columns' && Array.isArray(el.props?.children)) {
      for (const col of el.props.children) {
        const found = findElement(col, id);
        if (found) return found;
      }
    }
    if (Array.isArray(el.props?.children)) {
      const found = findElement(el.props.children, id);
      if (found) return found;
    }
  }
  return null;
}

export default function PropertiesPanel() {
  const elements = useLayoutStore((s) => s.elements);
  const selectedId = useLayoutStore((s) => s.selectedId);
  const updateProps = useLayoutStore((s) => s.updateProps);

  if (!selectedId) {
    return (
      <aside className="properties-panel">
        <div className="props-empty">
          <div className="props-empty-icon">⚙️</div>
          <p>Select an element to edit its properties</p>
        </div>
      </aside>
    );
  }

  const element = findElement(elements, selectedId);
  if (!element) return null;

  const PropsComponent = PROPS_MAP[element.type];
  const update = (newProps) => updateProps(selectedId, newProps);

  return (
    <aside className="properties-panel">
      <div className="props-header">
        <h3 className="props-title">
          <span className="props-type-badge">{element.type}</span>
          Properties
        </h3>
      </div>
      <div className="props-content">
        {PropsComponent ? (
          <PropsComponent props={element.props} update={update} />
        ) : (
          <p style={{ color: '#6b7280', fontSize: 13 }}>No properties available.</p>
        )}
      </div>
    </aside>
  );
}
