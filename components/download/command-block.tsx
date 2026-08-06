"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  /** Shown in the terminal title bar, e.g. "Terminal". */
  label: string;
  /** Rendered verbatim, one line each. Lines starting with `#` render as comments. */
  lines: string[];
  /** Optional affirmation under the block, e.g. "No security prompt". */
  affirm?: string;
};

/**
 * A copyable command block dressed as a terminal.
 *
 * Reuses the `.gp__*` chrome built for the safety section rather than inventing a
 * second terminal look. The copy target is exactly what is rendered — copying
 * something other than what the user can see is the kind of surprise that erodes
 * trust in an install page.
 */
export default function CommandBlock({ label, lines, affirm }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copy = useCallback(async () => {
    const text = lines.join("\n");
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers, or a document that never got clipboard permission.
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        return; // Give up silently rather than showing a false "Copied".
      } finally {
        document.body.removeChild(ta);
      }
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }, [lines]);

  return (
    <div className="cmd">
      <div className="cmd__bar">
        <span className="cmd__label">{label}</span>
        <button
          type="button"
          className="cmd__copy"
          onClick={copy}
          data-copied={copied || undefined}
        >
          {copied ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="9" y="9" width="12" height="12" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </svg>
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <pre className="cmd__body">
        {lines.map((line, i) => (
          <span
            className="cmd__line"
            key={i}
            data-comment={line.trimStart().startsWith("#") || undefined}
          >
            {line || " "}
          </span>
        ))}
      </pre>

      {affirm && (
        <p className="cmd__affirm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          {affirm}
        </p>
      )}
    </div>
  );
}
