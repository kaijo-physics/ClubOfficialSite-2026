"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LuCheck, LuCopy, LuX } from "react-icons/lu";

const copyButtonStates = {
  idle: { Icon: LuCopy, label: "", message: "コードをコピー" },
  copied: { Icon: LuCheck, label: "Copied", message: "コピーしました" },
  error: { Icon: LuX, label: "Copy failed", message: "コピーできませんでした" },
};

type CopyStatus = Exclude<keyof typeof copyButtonStates, "idle">;
const COPY_MESSAGE_TIME_MS = 1000;

export default function CodeBlock({ children }: { children: ReactNode }) {
  const codeBlockRef = useRef<HTMLPreElement>(null);
  const latestCopyId = useRef(0);
  const [copyResult, setCopyResult] = useState<{
    status: CopyStatus;
  } | null>(null);
  const { Icon, label, message } =
    copyButtonStates[copyResult?.status ?? "idle"];

  useEffect(() => {
    if (!copyResult) {
      return;
    }

    const messageTimer = window.setTimeout(
      () => setCopyResult(null),
      COPY_MESSAGE_TIME_MS,
    );
    return () => window.clearTimeout(messageTimer);
  }, [copyResult]);

  async function copyCode() {
    const codeText = codeBlockRef.current?.textContent;
    if (codeText == null) {
      return;
    }

    const copyId = ++latestCopyId.current;
    let status: CopyStatus = "copied";
    try {
      await navigator.clipboard.writeText(codeText);
    } catch {
      status = "error";
    }

    if (copyId === latestCopyId.current) {
      setCopyResult({ status });
    }
  }

  function clearCopyMessage() {
    latestCopyId.current += 1;
    setCopyResult(null);
  }

  return (
    <div className="group relative" onMouseLeave={clearCopyMessage}>
      <pre ref={codeBlockRef} className="hljs">
        {children}
      </pre>
      <button
        type="button"
        onClick={copyCode}
        aria-label="コードをコピー"
        title={message}
        className="bg-surface-dark transition-colors active:bg-heading active:duration-75 motion-reduce:transition-none absolute top-2 right-2 flex h-8 min-w-8 cursor-pointer items-center justify-center gap-1.5 rounded px-2 text-xs text-slate-200 group-hover:pointer-events-auto group-hover:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100 pointer-fine:pointer-events-none pointer-fine:opacity-0"
      >
        {label}
        <Icon size={16} className="shrink-0" aria-hidden="true" />
      </button>
      <span role="status" className="sr-only">
        {copyResult ? message : ""}
      </span>
    </div>
  );
}
