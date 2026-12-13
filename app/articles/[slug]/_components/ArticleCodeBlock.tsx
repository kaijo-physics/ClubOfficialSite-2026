"use client";

import { Check, Copy, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Button from "@/components/ui/Button";

const copyFeedback = {
  idle: { icon: Copy, label: "", message: "コードをコピー" },
  copied: { icon: Check, label: "Copied", message: "コピーしました" },
  error: { icon: X, label: "Copy failed", message: "コピーできませんでした" },
};

type CopyStatus = Exclude<keyof typeof copyFeedback, "idle">;
const COPY_FEEDBACK_DURATION_MS = 1000;

export default function ArticleCodeBlock({
  children,
}: {
  children: ReactNode;
}) {
  const codeBlock = useRef<HTMLPreElement>(null);
  const latestCopyRequest = useRef(0);
  const [copyResult, setCopyResult] = useState<{
    status: CopyStatus;
  } | null>(null);
  const {
    icon: CopyIcon,
    label,
    message,
  } = copyFeedback[copyResult?.status ?? "idle"];

  useEffect(() => {
    if (!copyResult) {
      return;
    }

    const resetTimer = window.setTimeout(
      () => setCopyResult(null),
      COPY_FEEDBACK_DURATION_MS,
    );
    return () => window.clearTimeout(resetTimer);
  }, [copyResult]);

  async function handleCopyClick() {
    const code = codeBlock.current?.textContent;
    if (code == null) {
      return;
    }

    const request = ++latestCopyRequest.current;
    let status: CopyStatus = "copied";
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      status = "error";
    }

    if (request === latestCopyRequest.current) {
      setCopyResult({ status });
    }
  }

  function resetCopyResult() {
    latestCopyRequest.current += 1;
    setCopyResult(null);
  }

  return (
    <div className="group relative" onMouseLeave={resetCopyResult}>
      <pre ref={codeBlock} className="hljs">
        {children}
      </pre>
      <Button
        variant="unstyled"
        onClick={handleCopyClick}
        aria-label="コードをコピー"
        title={message}
        className="bg-surface-dark absolute top-2 right-2 flex h-8 min-w-8 cursor-pointer items-center justify-center gap-1.5 rounded px-2 text-xs text-mist-200 group-hover:pointer-events-auto group-hover:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100 pointer-fine:pointer-events-none pointer-fine:opacity-0"
      >
        {label}
        <CopyIcon size={16} className="shrink-0" aria-hidden="true" />
      </Button>
      <span role="status" className="sr-only">
        {copyResult ? message : ""}
      </span>
    </div>
  );
}
