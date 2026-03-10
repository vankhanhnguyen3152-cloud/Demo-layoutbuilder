export default function DividerElement({ props }) {
  return (
    <hr
      style={{
        borderColor: props.color,
        borderWidth: props.thickness,
        borderStyle: 'solid',
        margin: `${props.marginY}px 0`,
      }}
    />
  );
}
