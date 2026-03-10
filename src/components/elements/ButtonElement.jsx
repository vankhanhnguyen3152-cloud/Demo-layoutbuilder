export default function ButtonElement({ props }) {
  return (
    <div style={{ padding: 4 }}>
      <button
        style={{
          backgroundColor: props.backgroundColor,
          color: props.color,
          fontSize: props.fontSize,
          fontWeight: props.fontWeight,
          borderRadius: props.borderRadius,
          padding: `${props.padding}px ${props.paddingX}px`,
          border: 'none',
          cursor: 'pointer',
          display: 'inline-block',
          transition: 'opacity 0.15s',
        }}
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
      >
        {props.label}
      </button>
    </div>
  );
}
