export default function TextElement({ props, isSelected }) {
  return (
    <p
      style={{
        fontSize: props.fontSize,
        fontWeight: props.fontWeight,
        color: props.color,
        textAlign: props.textAlign,
        padding: props.padding,
        margin: 0,
        lineHeight: 1.6,
        wordBreak: 'break-word',
      }}
    >
      {props.content}
    </p>
  );
}
