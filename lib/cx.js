/** Joins class names, skipping falsy values: cx("btn", active && "active") */
export function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}
