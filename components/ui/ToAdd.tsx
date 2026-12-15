/** Visible marker for missing information. Listed in README.md. */
export function ToAdd({ label }: { label?: string }) {
  return <span className="todo">{label ? `[TO ADD: ${label}]` : "[TO ADD]"}</span>;
}

/** Shows the value, or a [TO ADD] marker when it is missing. */
export function Fill({ value, label }: { value: string | number | null | undefined; label?: string }) {
  if (value === null || value === undefined || value === "") return <ToAdd label={label} />;
  return <>{value}</>;
}

/** Renders text and turns any "[TO ADD...]" part into a visible marker. */
export function Marked({ text }: { text: string }) {
  const parts = text.split(/(\[TO ADD[^\]]*\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[TO ADD") ? (
          <span key={i} className="todo">
            {p}
          </span>
        ) : (
          p
        ),
      )}
    </>
  );
}
