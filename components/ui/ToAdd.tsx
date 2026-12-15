import { showMissing } from "@/lib/missing";

/** Marker for missing information. Shown only in preview mode (see lib/missing.ts). */
export function ToAdd({ label }: { label?: string }) {
  if (!showMissing) return null;
  return <span className="todo">{label ? `[TO ADD: ${label}]` : "[TO ADD]"}</span>;
}

/** Shows the value, or a [TO ADD] marker (preview mode only) when it is missing. */
export function Fill({ value, label }: { value: string | number | null | undefined; label?: string }) {
  if (value === null || value === undefined || value === "") return <ToAdd label={label} />;
  return <>{value}</>;
}

/** Renders text and turns any "[TO ADD...]" part into a visible marker (removed outside preview mode). */
export function Marked({ text }: { text: string }) {
  const parts = text.split(/(\[TO ADD[^\]]*\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[TO ADD") ? (
          showMissing ? (
            <span key={i} className="todo">
              {p}
            </span>
          ) : null
        ) : (
          p
        ),
      )}
    </>
  );
}
