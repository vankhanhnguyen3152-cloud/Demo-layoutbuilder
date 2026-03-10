export default function HeadingElement({ props }) {
  const Tag = props.level || 'h2';
  return (
    <Tag
      style={{
        fontSize: props.fontSize,
        fontWeight: props.fontWeight,
        color: props.color,
        textAlign: props.textAlign,
        padding: props.padding,
        margin: 0,
        lineHeight: 1.3,
        wordBreak: 'break-word',
      }}
    >
      {props.content}
    </Tag>
  );
}
