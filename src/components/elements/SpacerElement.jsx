export default function SpacerElement({ props }) {
  return (
    <div
      style={{ height: props.height, width: '100%', position: 'relative' }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#9ca3af',
          fontSize: 12,
          pointerEvents: 'none',
          opacity: 0.6,
          borderTop: '1px dashed #d1d5db',
          borderBottom: '1px dashed #d1d5db',
        }}
      >
        Spacer ({props.height}px)
      </div>
    </div>
  );
}
