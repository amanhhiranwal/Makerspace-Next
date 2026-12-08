/** Text input with a label that floats above it (styled by `.floating-label`). */
export default function FloatingField({ id, name, label, type = "text", placeholder, required = false }) {
  return (
    <div className="floating-label">
      <input type={type} id={id} name={name} required={required} placeholder={placeholder} />{" "}
      <label htmlFor={id}>
        {label}
        {required && (
          <>
            {" "}
            <span className="required">*</span>
          </>
        )}
      </label>
    </div>
  );
}
