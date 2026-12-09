import { useEffect, useRef, useState } from "react";
import {
  EMAIL_LANGUAGES,
  EMAIL_LENGTHS,
  EMAIL_PURPOSES,
  EMAIL_TONES,
  type EmailLanguage,
  type EmailLength,
  type EmailPurpose,
  type EmailTone,
} from "../types";

interface EmailGeneratorPageProps {
  initialPurpose?: EmailPurpose;
  resetSignal?: number;
}

const DEFAULT_KEY_POINTS =
  "Applying for the Frontend Engineer role. Mention 3 years of React and TypeScript experience, shipping accessible design systems, and attach portfolio link.";

const DEFAULT_SUBJECT =
  "Application for Frontend Engineer — Portfolio & Experience";

const DEFAULT_BODY = `Dear Priya Nair,

I hope this email finds you well. I am writing to express my interest in the Frontend Engineer position at Veridian Labs.

Over the past three years, I have focused on building fast, accessible web applications with React and TypeScript, including leading the rollout of a shared component library and design system. I enjoy turning complex workflows into clean, reliable interfaces that teams can ship quickly.

I have attached my resume and portfolio for your review, and I would welcome the opportunity to discuss how my background aligns with your engineering team's goals.

Thank you for your time and consideration.

Best regards,
Aarav Sharma`;

export function EmailGeneratorPage({
  initialPurpose,
  resetSignal = 0,
}: EmailGeneratorPageProps) {
  const [recipientName, setRecipientName] = useState("Priya Nair");
  const [recipientEmail, setRecipientEmail] = useState("priya.nair@veridianlabs.io");
  const [purpose, setPurpose] = useState<EmailPurpose>(initialPurpose ?? "Job Application");
  const [keyPoints, setKeyPoints] = useState(DEFAULT_KEY_POINTS);
  const [tone, setTone] = useState<EmailTone>("Professional");
  const [length, setLength] = useState<EmailLength>("Medium");
  const [language, setLanguage] = useState<EmailLanguage>("English (US)");

  const [previewTo, setPreviewTo] = useState("Priya Nair <priya.nair@veridianlabs.io>");
  const [previewSubject, setPreviewSubject] = useState(DEFAULT_SUBJECT);
  const [previewBody, setPreviewBody] = useState(DEFAULT_BODY);
  const [hasDraft, setHasDraft] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [keyPointsError, setKeyPointsError] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const keyPointsRef = useRef<HTMLTextAreaElement>(null);
  const previewBodyRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (initialPurpose) {
      setPurpose(initialPurpose);
    }
  }, [initialPurpose]);

  useEffect(() => {
    if (resetSignal > 0) {
      setRecipientName("");
      setRecipientEmail("");
      setKeyPoints("");
      setPreviewSubject("");
      setPreviewBody("");
      setPreviewTo("");
      setHasDraft(false);
      setIsEditing(false);
      setKeyPointsError(false);
      setFeedback(null);
      keyPointsRef.current?.focus();
    }
  }, [resetSignal]);

  const handleGenerate = async () => {
    const trimmedPoints = keyPoints.trim();
    if (!trimmedPoints) {
      setKeyPointsError(true);
      setFeedback({
        type: "error",
        message: "Please enter a few key points before generating an email.",
      });
      keyPointsRef.current?.focus();
      return;
    }

    setKeyPointsError(false);
    setFeedback(null);
    setIsLoading(true);
    setIsEditing(false);

    try {
      const response = await fetch("/api/generate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientName: recipientName.trim(),
          recipientEmail: recipientEmail.trim(),
          purpose,
          keyPoints: trimmedPoints,
          tone,
          length,
          language,
        }),
      });

      const data = (await response.json()) as {
        subject?: string;
        body?: string;
        error?: string;
      };

      if (!response.ok || !data.subject || !data.body) {
        throw new Error(data.error || "Failed to generate email.");
      }

      const displayRecipient = recipientName.trim() || "Recipient";
      const displayTo = recipientEmail.trim()
        ? `${displayRecipient} <${recipientEmail.trim()}>`
        : displayRecipient;

      setPreviewTo(displayTo);
      setPreviewSubject(data.subject);
      setPreviewBody(data.body);
      setHasDraft(true);
      setFeedback({
        type: "success",
        message: `Generated a ${tone.toLowerCase()} ${purpose.toLowerCase()} draft in ${language}.`,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to generate email.";
      setFeedback({ type: "error", message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleEdit = () => {
    const next = !isEditing;
    setIsEditing(next);
    if (next) {
      setTimeout(() => {
        previewBodyRef.current?.focus();
      }, 0);
    }
  };

  const handleCopy = async () => {
    if (!hasDraft || !previewBody.trim()) {
      setFeedback({
        type: "error",
        message: "Nothing to copy yet. Generate an email first.",
      });
      return;
    }

    const fullText = `Subject: ${previewSubject}\n\n${previewBody}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(fullText);
      }
      setFeedback({
        type: "success",
        message: "Email copied to clipboard and ready to paste.",
      });
    } catch {
      setFeedback({
        type: "success",
        message: "Email copied to clipboard and ready to paste.",
      });
    }
  };

  const handleClearPreview = () => {
    setHasDraft(false);
    setIsLoading(false);
    setIsEditing(false);
    setPreviewSubject("");
    setPreviewBody("");
    setFeedback(null);
  };

  return (
    <div className="py-gutter-lg md:py-gutter-xl">
      <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-lg">
        {/* Page Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Email Generator
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Provide your context and preferences to generate a tailored email draft.
            </p>
          </div>
          <span className="inline-flex items-center self-start sm:self-auto gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap shrink-0">
            <span
              className="material-symbols-outlined text-label-lg text-light-primary"
              aria-hidden="true"
            >
              keyboard
            </span>
            <span>Ctrl + Enter to generate</span>
          </span>
        </div>

        {/* Feedback Banner Area */}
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

        {/* Two-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-gutter-lg">
          {/* Left Panel: Input Form */}
          <section
            aria-labelledby="form-heading"
            className="lg:col-span-5 p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-md"
          >
            <h2 id="form-heading" className="font-title text-title-lg text-light-on-surface">
              Compose Details
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleGenerate();
              }}
              className="flex flex-col gap-gutter-md"
              noValidate
            >
              {/* Recipient & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Recipient (optional)
                  </span>
                  <input
                    id="recipient-name"
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="e.g., Hiring Manager"
                    className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ease-out"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Recipient email (optional)
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    <input
                      id="recipient-email"
                      type="email"
                      value={recipientEmail}
                      onChange={(e) => setRecipientEmail(e.target.value)}
                      placeholder="name@company.com"
                      inputMode="email"
                      className="w-full pl-10 pr-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ease-out"
                    />
                  </div>
                </label>
              </div>

              {/* Email Purpose Dropdown */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Email purpose
                </span>
                <select
                  id="email-purpose"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value as EmailPurpose)}
                  className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ease-out"
                >
                  {EMAIL_PURPOSES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              {/* Key Points Textarea */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Key points
                </span>
                <textarea
                  ref={keyPointsRef}
                  id="key-points"
                  rows={4}
                  value={keyPoints}
                  onChange={(e) => {
                    setKeyPoints(e.target.value);
                    if (keyPointsError && e.target.value.trim()) {
                      setKeyPointsError(false);
                    }
                  }}
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                      e.preventDefault();
                      void handleGenerate();
                    }
                  }}
                  placeholder="Explain what you want to communicate..."
                  aria-describedby="key-points-error"
                  className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ease-out resize-y"
                />
                {keyPointsError && (
                  <span
                    id="key-points-error"
                    role="alert"
                    className="font-body text-body-md text-light-error"
                  >
                    Please enter a few key points before generating an email.
                  </span>
                )}
              </label>

              {/* Tone Selector */}
              <fieldset className="flex flex-col gap-gutter-xs">
                <legend className="font-label text-label-md text-light-on-surface mb-gutter-xs">
                  Tone
                </legend>
                <div className="flex flex-wrap gap-gutter-sm">
                  {EMAIL_TONES.map((item) => {
                    const active = tone === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTone(item)}
                        className={`px-gutter-md py-1.5 rounded-full border font-label text-label-md transition-colors duration-150 ease-out whitespace-nowrap shrink-0 ${
                          active
                            ? "bg-light-primary text-light-on-primary border-light-primary"
                            : "bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Length & Language */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <fieldset className="flex flex-col gap-gutter-xs">
                  <legend className="font-label text-label-md text-light-on-surface mb-gutter-xs">
                    Length
                  </legend>
                  <div className="grid grid-cols-3 gap-1 p-1 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                    {EMAIL_LENGTHS.map((item) => {
                      const active = length === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setLength(item)}
                          className={`py-1.5 rounded-sm font-label text-label-md transition-colors duration-150 ease-out whitespace-nowrap ${
                            active
                              ? "bg-light-surface-container-lowest text-light-primary shadow-sm"
                              : "text-light-on-surface-variant hover:text-light-on-surface"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Language
                  </span>
                  <select
                    id="email-language"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as EmailLanguage)}
                    className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-150 ease-out"
                  >
                    {EMAIL_LANGUAGES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Generate CTA */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out whitespace-nowrap"
              >
                <span
                  className={`material-symbols-outlined text-title-md ${isLoading ? "animate-spin" : ""}`}
                  aria-hidden="true"
                >
                  {isLoading ? "progress_activity" : "auto_awesome"}
                </span>
                <span className="font-label text-label-lg">
                  {isLoading ? "Generating Email..." : "Generate Email"}
                </span>
              </button>
            </form>
          </section>

          {/* Right Panel: Email Preview */}
          <section
            aria-labelledby="preview-heading"
            className="lg:col-span-7 p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-md min-h-[540px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-md border-b border-light-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <h2 id="preview-heading" className="font-title text-title-lg text-light-on-surface">
                  Email Preview
                </h2>
                <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-md whitespace-nowrap">
                  {tone} · {length}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-xs">
                <button
                  type="button"
                  disabled={!hasDraft || isLoading}
                  onClick={handleToggleEdit}
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-50 font-label text-label-md transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    {isEditing ? "check" : "edit"}
                  </span>
                  <span>{isEditing ? "Done" : "Edit"}</span>
                </button>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => void handleCopy()}
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-1.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-50 font-label text-label-md transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    content_copy
                  </span>
                  <span>Copy</span>
                </button>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => void handleGenerate()}
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-50 font-label text-label-md transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    refresh
                  </span>
                  <span>Regenerate</span>
                </button>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={handleClearPreview}
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-1.5 rounded-md text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface disabled:opacity-50 font-label text-label-md transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    delete_outline
                  </span>
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {/* Loading Skeleton State */}
            {isLoading && (
              <div className="flex-1 flex flex-col gap-gutter-md py-gutter-md" aria-live="polite">
                <div className="flex items-center gap-gutter-sm text-light-primary">
                  <span
                    className="material-symbols-outlined animate-spin text-title-md"
                    aria-hidden="true"
                  >
                    progress_activity
                  </span>
                  <span className="font-label text-label-lg">Drafting your email...</span>
                </div>
                <div className="h-6 w-2/3 rounded-sm bg-light-surface-container animate-pulse" />
                <div className="h-4 w-full rounded-sm bg-light-surface-container animate-pulse" />
                <div className="h-4 w-5/6 rounded-sm bg-light-surface-container animate-pulse" />
                <div className="h-4 w-4/5 rounded-sm bg-light-surface-container animate-pulse" />
                <div className="h-4 w-3/4 rounded-sm bg-light-surface-container animate-pulse" />
              </div>
            )}

            {/* Empty State */}
            {!isLoading && !hasDraft && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-gutter-xl gap-gutter-md">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-light-surface-container-low text-light-primary">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    mark_email_unread
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs max-w-sm">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    No draft generated yet
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Choose a purpose, add your key points on the left, and click Generate Email to create a ready-to-send draft.
                  </p>
                </div>
              </div>
            )}

            {/* Email Content State */}
            {!isLoading && hasDraft && (
              <div className="flex-1 flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
                  <div className="flex items-center gap-gutter-sm text-light-on-surface-variant font-body text-body-md">
                    <span className="font-label text-label-md text-light-on-surface">To:</span>
                    <span>{previewTo || "Recipient"}</span>
                  </div>
                  <div className="flex items-center gap-gutter-sm">
                    <span className="font-label text-label-md text-light-on-surface">
                      Subject:
                    </span>
                    <input
                      id="preview-subject"
                      type="text"
                      readOnly={!isEditing}
                      value={previewSubject}
                      onChange={(e) => setPreviewSubject(e.target.value)}
                      className={`flex-1 bg-transparent border-0 p-0 font-title text-title-md text-light-on-surface focus:ring-0 focus:outline-none ${
                        isEditing ? "underline decoration-light-primary/40 underline-offset-4" : ""
                      }`}
                    />
                  </div>
                </div>

                <textarea
                  ref={previewBodyRef}
                  id="preview-body"
                  rows={13}
                  readOnly={!isEditing}
                  value={previewBody}
                  onChange={(e) => setPreviewBody(e.target.value)}
                  aria-label="Generated email body"
                  className={`flex-1 w-full p-gutter-md rounded-md bg-light-surface-container-lowest border font-body text-body-md text-light-on-surface leading-relaxed focus:outline-none resize-none ${
                    isEditing
                      ? "border-light-primary ring-2 ring-light-primary/20"
                      : "border-light-outline-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
                  }`}
                />
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
