export default function ImageElement({ props }) {
  return (
    <div style={{ padding: 4 }}>
      <img
        src={props.src}
        alt={props.alt}
        style={{
          width: '100%',
          maxWidth: props.width,
          height: props.height,
          objectFit: props.objectFit,
          borderRadius: props.borderRadius,
          display: 'block',
        }}
        draggable={false}
      />
    </div>
  );
}
