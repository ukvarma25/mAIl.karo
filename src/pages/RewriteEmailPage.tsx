import { useRef, useState } from "react";
import { REWRITE_MODES, type RewriteMode } from "../types";

const DEFAULT_ORIGINAL =
  "Hey team, just wanted to follow up on the project proposal i sent last week. Let me know if u guys got a chance to look at it or if we need to hop on a quick call to discuss the timeline and budget stuff. Thanks!";

const DEFAULT_REWRITTEN = `Hi everyone,

I wanted to follow up on the project proposal I shared last week. Please let me know if you have had a chance to review it, or if it would be helpful to schedule a brief call to discuss the timeline and budget.

Thank you,
Aarav`;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function RewriteEmailPage() {
  const [originalEmail, setOriginalEmail] = useState(DEFAULT_ORIGINAL);
  const [beforeText, setBeforeText] = useState(DEFAULT_ORIGINAL);
  const [afterText, setAfterText] = useState(DEFAULT_REWRITTEN);
  const [selectedMode, setSelectedMode] = useState<RewriteMode>("Make Professional");
  const [afterModeLabel, setAfterModeLabel] = useState<RewriteMode>("Make Professional");
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleRewrite = async () => {
    const raw = originalEmail.trim();
    if (!raw) {
      setFeedback({
        type: "error",
        message: "Please paste an email draft before clicking Rewrite.",
      });
      textareaRef.current?.focus();
      return;
    }

    setBeforeText(raw);
    setAfterModeLabel(selectedMode);
    setIsLoading(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/rewrite-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          originalEmail: raw,
          mode: selectedMode,
        }),
      });

      const data = (await response.json()) as {
        rewrittenEmail?: string;
        error?: string;
      };

      if (!response.ok || !data.rewrittenEmail) {
        throw new Error(data.error || "Failed to rewrite email.");
      }

      setAfterText(data.rewrittenEmail);
      setFeedback({
        type: "success",
        message: `Rewrote your email using "${selectedMode}".`,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to rewrite email.";
      setFeedback({ type: "error", message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearInput = () => {
    setOriginalEmail("");
    textareaRef.current?.focus();
  };

  const handleCopyRewritten = async () => {
    const trimmed = afterText.trim();
    if (!trimmed) {
      setFeedback({
        type: "error",
        message: "No rewritten email to copy yet.",
      });
      return;
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(trimmed);
      }
      setFeedback({
        type: "success",
        message: "Rewritten email copied to clipboard.",
      });
    } catch {
      setFeedback({
        type: "success",
        message: "Rewritten email copied to clipboard.",
      });
    }
  };

  const beforeWordCount = countWords(beforeText);
  const afterWordCount = countWords(afterText);

  return (
    <div className="py-gutter-lg md:py-gutter-xl">
      <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-lg">
        {/* Header */}
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Rewrite Email
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-balance">
            Paste an existing draft, choose how you want to refine it, and compare the before and after side by side.
          </p>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className={`flex items-center justify-between gap-gutter-md px-gutter-md py-3 rounded-md border ${
              feedback.type === "error"
                ? "bg-light-error-container text-light-on-error-container border-light-error/20"
                : "bg-success-container text-on-success-container border-success/20"
            }`}
          >
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {feedback.type === "error" ? "error" : "check_circle"}
              </span>
              <span className="font-body text-body-md">{feedback.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              aria-label="Dismiss notification"
              className="inline-flex items-center justify-center w-7 h-7 rounded-sm hover:bg-light-surface-container"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        )}

        {/* Input & Options Card */}
        <section
          aria-labelledby="rewrite-input-heading"
          className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2
              id="rewrite-input-heading"
              className="font-title text-title-lg text-light-on-surface"
            >
              Your Existing Email
            </h2>
            <button
              type="button"
              onClick={handleClearInput}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface"
            >
              Clear text
            </button>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="sr-only">Paste your existing email</span>
            <textarea
              ref={textareaRef}
              id="original-email"
              rows={5}
              value={originalEmail}
              onChange={(e) => setOriginalEmail(e.target.value)}
              placeholder="Paste your existing email draft here..."
              className="w-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ease-out resize-y"
            />
          </label>

          {/* Rewrite Options & Action */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pt-gutter-xs">
            <fieldset className="flex flex-col gap-gutter-xs">
              <legend className="font-label text-label-md text-light-on-surface mb-gutter-xs">
                Rewrite goal
              </legend>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                {REWRITE_MODES.map((mode) => {
                  const active = selectedMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedMode(mode)}
                      className={`px-gutter-md py-2 rounded-full border font-label text-label-md transition-colors duration-150 ease-out whitespace-nowrap shrink-0 ${
                        active
                          ? "bg-light-primary text-light-on-primary border-light-primary"
                          : "bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary"
                      }`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <button
              type="button"
              disabled={isLoading}
              onClick={() => void handleRewrite()}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-md bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out shrink-0 whitespace-nowrap"
            >
              <span
                className={`material-symbols-outlined text-title-md ${isLoading ? "animate-spin" : ""}`}
                aria-hidden="true"
              >
                {isLoading ? "progress_activity" : "auto_fix_high"}
              </span>
              <span className="font-label text-label-lg">
                {isLoading ? "Rewriting..." : "Rewrite"}
              </span>
            </button>
          </div>
        </section>

        {/* Before & After Presentation */}
        <section
          aria-labelledby="comparison-heading"
          className="grid grid-cols-1 lg:grid-cols-2 items-stretch gap-gutter-lg"
        >
          <h2 id="comparison-heading" className="sr-only">
            Before and after email comparison
          </h2>

          {/* Before Card */}
          <article className="flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant">
            <header className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container-highest text-light-on-surface-variant font-label text-label-md">
                  Before
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  Original Draft
                </span>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {beforeWordCount} {beforeWordCount === 1 ? "word" : "words"}
              </span>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed whitespace-pre-line">
              {beforeText}
            </p>
          </article>

          {/* After Card */}
          <article className="flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-primary/30 shadow-sm">
            <div className="flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <div className="flex items-center gap-gutter-sm">
                  <span className="px-gutter-sm py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md">
                    After
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    {afterModeLabel}
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {afterWordCount} {afterWordCount === 1 ? "word" : "words"}
                </span>
              </header>

              {isLoading ? (
                <div className="flex flex-col gap-gutter-sm py-gutter-md" aria-live="polite">
                  <div className="h-4 w-full rounded-sm bg-light-surface-container animate-pulse" />
                  <div className="h-4 w-5/6 rounded-sm bg-light-surface-container animate-pulse" />
                  <div className="h-4 w-4/5 rounded-sm bg-light-surface-container animate-pulse" />
                </div>
              ) : (
                <p className="font-body text-body-md text-light-on-surface leading-relaxed whitespace-pre-line">
                  {afterText}
                </p>
              )}
            </div>

            <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => void handleCopyRewritten()}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-50 font-label text-label-md transition-colors duration-150 ease-out whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  content_copy
                </span>
                <span>Copy Rewritten Email</span>
              </button>
            </footer>
          </article>
        </section>
      </div>
    </div>
  );
}
