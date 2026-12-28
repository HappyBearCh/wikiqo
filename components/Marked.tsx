/** Developer-written citation text: `*asterisks*` become italics, `{braces}` become underlined blanks. */
export default function Marked({ text }: { text: string }) {
  return text.split(/(\*[^*]+\*)/).map((run, i) => {
    const italic = run.startsWith("*");
    const parts = (italic ? run.slice(1, -1) : run).split(/(\{[^}]+\})/).map((part, j) =>
      part.startsWith("{") ? (
        <span key={j} className="text-accent underline decoration-dotted underline-offset-4">
          {part.slice(1, -1)}
        </span>
      ) : (
        part
      ),
    );
    return italic ? <i key={i}>{parts}</i> : <span key={i}>{parts}</span>;
  });
}
