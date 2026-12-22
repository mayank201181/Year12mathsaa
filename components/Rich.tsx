// Markdown-lite + {{maths}} renderer used for every piece of content text.
// See the format notes at the top of lib/types.ts.
import { Fragment, type ReactNode } from "react";
import { toMathML } from "@/lib/mathml";
import { splitScripts, svgScripts, type Piece } from "@/lib/scripts";

// Keys are positions within one render call, so re-rendering the same text keeps
// the same DOM (no remounts: text selection and aria-live regions survive).

/** Ordinary words, with E_k and 10^(−3) set as small lowered and raised letters (lib/scripts.ts). */
function words(text: string, code = false, joined = false): ReactNode {
  const pieces = splitScripts(text, code, joined);
  return pieces.length === 1 ? text : pieces.map(piece);
}

function piece(p: Piece, i: number): ReactNode {
  if (typeof p === "string") return <Fragment key={i}>{p}</Fragment>;
  return p.kind === "sub" ? <sub key={i}>{p.body.map(piece)}</sub> : <sup key={i}>{p.body.map(piece)}</sup>;
}

/** What stands between two backticks. Maths in it is typeset; the rest keeps its asterisks. */
function codeText(text: string): ReactNode {
  if (!text.includes("{{")) return words(text, true);
  return text.split(/(\{\{[\s\S]+?\}\}(?!\}))/g).map((part, i) =>
    part.startsWith("{{") && part.endsWith("}}") ? (
      <span key={i} className="math" dangerouslySetInnerHTML={{ __html: toMathML(part.slice(2, -2)) }} />
    ) : (
      <Fragment key={i}>{words(part, true)}</Fragment>
    ),
  );
}

function renderCodeOrMath(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const k = () => out.length;
  for (const part of text.split(/(\{\{[\s\S]+?\}\}(?!\}))/g)) {
    if (!part) continue;
    if (part.startsWith("{{") && part.endsWith("}}")) {
      out.push(
        <span key={k()} className="math" dangerouslySetInnerHTML={{ __html: toMathML(part.slice(2, -2)) }} />,
      );
      continue;
    }
    for (const seg of part.split(/(`[^`]+`)/g)) {
      if (!seg) continue;
      if (seg.startsWith("`") && seg.endsWith("`") && seg.length > 2) {
        out.push(<code key={k()}>{codeText(seg.slice(1, -1))}</code>);
      } else {
        out.push(<Fragment key={k()}>{words(seg)}</Fragment>);
      }
    }
  }
  return out;
}

function renderBoldInner(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const k = () => out.length;
  for (const seg of text.split(/(\{\{[\s\S]+?\}\}(?!\})|`[^`]+`|\*(?![*\s])(?:\{\{[\s\S]+?\}\}(?!\})|[^*{]|\{(?!\{))+\*)/g)) {
    if (!seg) continue;
    if (seg.startsWith("{{") && seg.endsWith("}}")) {
      out.push(
        <span key={k()} className="math" dangerouslySetInnerHTML={{ __html: toMathML(seg.slice(2, -2)) }} />,
      );
    } else if (seg.startsWith("`") && seg.endsWith("`") && seg.length > 2) {
      out.push(<code key={k()}>{codeText(seg.slice(1, -1))}</code>);
    } else if (seg.startsWith("*") && seg.endsWith("*") && seg.length > 2) {
      out.push(<em key={k()}>{renderCodeOrMath(seg.slice(1, -1))}</em>);
    } else {
      out.push(<Fragment key={k()}>{words(seg)}</Fragment>);
    }
  }
  return out;
}

/** Inline: {{maths}}, **bold**, *italic*, `code`. Newlines become <br/>. */
export function renderInline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const k = () => out.length;
  const tokens = String(text ?? "").split(
    /(\{\{[\s\S]+?\}\}(?!\})|\*\*\*[^*\s](?:[^*\n]*[^*\s])?\*\*\*|\*\*(?:\{\{[^\n]+?\}\}(?!\})|`[^`\n]+`|\*(?!\*)|[^*\n])+\*\*|`[^`]+`|\*(?![*\s])(?:\{\{[\s\S]+?\}\}(?!\})|[^*{]|\{(?!\{))+\*|\n)/g,
  );
  let styled = false; // the token before was bold or italic, with nothing in between
  for (const t of tokens) {
    if (!t) continue;
    if (t === "\n") out.push(<br key={k()} />);
    else if (t.startsWith("{{") && t.endsWith("}}")) {
      out.push(
        <span key={k()} className="math" dangerouslySetInnerHTML={{ __html: toMathML(t.slice(2, -2)) }} />,
      );
    } else if (/^\*\*\*[^*]+\*\*\*$/.test(t)) {
      out.push(<strong key={k()}><em>{renderCodeOrMath(t.slice(3, -3))}</em></strong>);
    } else if (t.startsWith("**") && t.endsWith("**") && t.length > 4) {
      out.push(<strong key={k()}>{renderBoldInner(t.slice(2, -2))}</strong>);
    } else if (t.startsWith("`") && t.endsWith("`") && t.length > 2) {
      out.push(<code key={k()}>{codeText(t.slice(1, -1))}</code>);
    } else if (t.startsWith("*") && t.endsWith("*") && t.length > 2) {
      out.push(<em key={k()}>{renderCodeOrMath(t.slice(1, -1))}</em>);
    } else {
      out.push(<Fragment key={k()}>{words(t, false, styled)}</Fragment>);
    }
    styled = /^\*/.test(t) && t.endsWith("*") && t.length > 2;
  }
  return out;
}

/** Cells of one table row. A | inside {{maths}}, as in {{|v|}} or {{P(A | B)}}, is not a cell wall, and neither is one inside `code`. (splitRowKeepMaths) */
function splitRow(l: string): string[] {
  const bars: string[] = [];
  const kept = l.replace(/\{\{[\s\S]*?\}\}(?!\})|`[^`\n]*`/g, (m) => (bars.push(m), `\u0001${bars.length - 1}\u0001`));
  return kept
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.replace(/\u0001(\d+)\u0001/g, (_m, i: string) => bars[Number(i)]).trim());
}

function renderTable(lines: string[], key: number): ReactNode {
  const rows = lines.filter((l) => !/^\s*\|?\s*:?-{2,}/.test(l));
  const [head, ...body] = rows.map(splitRow);
  return (
    <div key={key} className="rich-table-wrap">
      <table className="rich-table">
        <thead>
          <tr>{head.map((c, i) => <th key={i}>{renderInline(c)}</th>)}</tr>
        </thead>
        <tbody>
          {body.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{renderInline(c)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Block-level renderer: paragraphs, bullets, numbered lists, tables, callouts, calc lines. */
export function renderBlocks(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const k = () => out.length;
  const blocks = String(text ?? "").replace(/\r\n/g, "\n").split(/\n\s*\n/);
  for (const block of blocks) {
    if (!block.trim()) continue;
    const lines = block.split("\n");
    // Group consecutive lines of the same kind inside a block.
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (/^ {0,3}#{2,4}\s+/.test(line)) {
        const headingText = line.replace(/^ {0,3}#{2,4}\s+/, "");
        i++;
        out.push(
          <h4 key={k()} className="mt-4 mb-1.5 text-base font-extrabold text-ink">
            {renderInline(headingText)}
          </h4>,
        );
      } else if (/^\s*\|/.test(line)) {
        const tbl: string[] = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) tbl.push(lines[i++]);
        out.push(renderTable(tbl, k()));
      } else if (/^\s*[-•]\s+/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^\s*[-•]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-•]\s+/, ""));
        out.push(<ul key={k()} className="rich-ul">{items.map((it, j) => <li key={j}>{renderInline(it)}</li>)}</ul>);
      } else if (/^\s*\d+[.)]\s+/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+[.)]\s+/, ""));
        out.push(<ol key={k()} className="rich-ol" start={parseInt(line, 10)}>{items.map((it, j) => <li key={j}>{renderInline(it)}</li>)}</ol>);
      } else if (/^>\s?/.test(line)) {
        const q: string[] = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, ""));
        out.push(<blockquote key={k()} className="rich-callout">{renderInline(q.join("\n"))}</blockquote>);
      } else if (/^( {4}|\t)/.test(line)) {
        const c: string[] = [];
        while (i < lines.length && /^( {4}|\t)/.test(lines[i])) c.push(lines[i++].replace(/^( {4}|\t)/, ""));
        out.push(<div key={k()} className="rich-calc">{c.map((l, j) => <div key={j}>{renderInline(l)}</div>)}</div>);
      } else {
        const p: string[] = [];
        while (
          i < lines.length &&
          !/^ {0,3}#{2,4}\s+/.test(lines[i]) &&
          !/^\s*\|/.test(lines[i]) &&
          !/^\s*[-•]\s+/.test(lines[i]) &&
          !/^\s*\d+[.)]\s+/.test(lines[i]) &&
          !/^>\s?/.test(lines[i]) &&
          !/^( {4}|\t)/.test(lines[i])
        )
          p.push(lines[i++]);
        out.push(<p key={k()}>{renderInline(p.join("\n"))}</p>);
      }
    }
  }
  return out;
}

/** Rich block text. */
export function Rich({ text, className }: { text: string; className?: string }) {
  return <div className={`rich ${className ?? ""}`}>{renderBlocks(text)}</div>;
}

/** Rich inline text (for options, hints, short labels). */
export function RichInline({ text, className }: { text: string; className?: string }) {
  return <span className={className}>{renderInline(text)}</span>;
}

/** Inline SVG diagram from trusted content. */
export function Diagram({ svg, caption }: { svg: string; caption?: string }) {
  return (
    <figure className="diagram">
      <div className="diagram-svg" dangerouslySetInnerHTML={{ __html: svgScripts(svg) }} />
      {caption ? <figcaption>{renderInline(caption)}</figcaption> : null}
    </figure>
  );
}
