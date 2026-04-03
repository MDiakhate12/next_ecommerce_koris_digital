interface TagProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}
export default function Tag({ children, style }: TagProps) {
  return <div className="tag" style={style}>{children}</div>;
}
