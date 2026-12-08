/**
 * Select-like dropdown. The form script opens it, writes the chosen `data-value`
 * into the hidden input and shows the label in place of "Select".
 */
export default function CustomDropdown({ name, label, options }) {
  return (
    <div className="custom-dropdown floating-label">
      <button type="button" className="dropdown-toggle">
        <span className="dropdown-label">
          {label} <span className="required">*</span>
        </span>{" "}
        <span className="dropdown-placeholder">Select</span> <span className="dropdown-arrow">▾</span>
      </button>
      <ul className="dropdown-menu">
        {options.map((option) => (
          <li data-value={option.value} key={option.value}>
            {option.label}
          </li>
        ))}
      </ul>
      <input type="hidden" name={name} required />
    </div>
  );
}
