const markStyle = { fontSize: "2rem", color: "#999" };
const closeMarkStyle = { ...markStyle, transform: "rotate(180deg)", display: "inline-block" };

/** Quote text wrapped in the site's grey Bootstrap-icon quote marks. */
export default function Quote({ as: Tag = "p", className, children }) {
  return (
    <Tag className={className}>
      <i className="bi bi-quote" style={markStyle} /> {children}&nbsp;
      <i className="bi bi-quote" style={closeMarkStyle} />
    </Tag>
  );
}
