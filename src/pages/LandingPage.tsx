import { useState } from "react";
import type { EmailPurpose, PageId } from "../types";

interface LandingPageProps {
  onNavigate: (page: PageId, options?: { purpose?: EmailPurpose }) => void;
  authNoticeVisible: boolean;
  onDismissAuthNotice: () => void;
}

const HERO_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida/ALJJyrBVyprsqj9LLzRcyZKKjRXxxgBLU82ITNKyNIH7dbpT6_gXgYOtIKkPYfpT9xWGmLQygrcPEwPtsElsifOnSQWSK1f1dUJjEjVc0iJoKd25giBcMNM5HLNEoaycaA0lkACKeo8TtcPFkDtIVNC1m0Ew5GR1XCYw08Lrx8ZADEYMRvXDLVFlv3B_27Bd6tmuqmeQESUcP3meL-exaZkmcXs0fxhVlU0_jHt9H7KHV9w-XdsTZaKIAw3g3uRgcrKV_Lle";

export function LandingPage({
  onNavigate,
  authNoticeVisible,
  onDismissAuthNotice,
}: LandingPageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <>
      {authNoticeVisible && (
        <div
          id="auth-notice"
          className="max-w-[1200px] w-full mx-auto px-gutter-md sm:px-gutter-lg pt-gutter-md"
        >
          <div
            role="status"
            className="flex items-center justify-between gap-gutter-md px-gutter-md py-3 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface"
          >
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-light-primary text-title-md"
                aria-hidden="true"
              >
                info
              </span>
              <span className="font-body text-body-md">
                No account required to try mAIl.karo — jump straight into the Email Generator.
              </span>
            </div>
            <button
              type="button"
              onClick={onDismissAuthNotice}
              aria-label="Dismiss notice"
              className="inline-flex items-center justify-center w-7 h-7 rounded-sm text-light-on-surface-variant hover:bg-light-surface-container"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary font-label text-label-md">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                auto_awesome
              </span>
              <span>AI-Powered Email Assistant</span>
            </span>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Write Better Emails in Seconds.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Turn rough bullet points into clear, well-structured emails tailored to your recipient, purpose, and tone—or polish an existing draft before you hit send.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate("generator")}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  edit_square
                </span>
                <span className="font-label text-label-lg">Start Writing</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate("rewrite")}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Rewrite an Email</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm text-light-on-surface-variant">
              <div className="flex items-center gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-success text-title-md"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-body text-body-md">6 tone presets</span>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-success text-title-md"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-body text-body-md">Instant grammar polish</span>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-success text-title-md"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-body text-body-md">Multi-language support</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-gutter-md rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-md">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="Illustration of mAIl.karo composing a clean, structured email with AI assistance"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-auto rounded-lg object-cover"
                />
              ) : (
                <div className="w-full aspect-[4/3] rounded-lg bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-light-primary text-light-on-primary">
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          mail
                        </span>
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">
                        Structured Draft Ready
                      </span>
                    </div>
                    <span className="font-label text-label-md text-light-primary">
                      Professional · Medium
                    </span>
                  </div>
                  <div className="flex flex-col gap-3 my-auto py-4">
                    <div className="h-4 w-3/4 rounded bg-light-surface-container-highest" />
                    <div className="h-3 w-full rounded bg-light-surface-container" />
                    <div className="h-3 w-11/12 rounded bg-light-surface-container" />
                    <div className="h-3 w-4/5 rounded bg-light-surface-container" />
                  </div>
                  <div className="flex justify-end">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md">
                      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                        content_copy
                      </span>
                      <span>Copy &amp; Send</span>
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="py-gutter-xl md:py-section bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Everything you need to send with confidence
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Whether you are applying for an internship, following up with a client, or requesting leave, mAIl.karo adapts to your context.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-gutter-lg">
            {/* Feature 1 */}
            <article className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-low text-light-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  drafts
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Generate Professional Emails
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Enter your purpose and a few quick points to get a complete subject line and structured message body.
                </p>
              </div>
            </article>

            {/* Feature 2 */}
            <article className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-low text-light-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  tune
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Choose Your Writing Tone
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Switch effortlessly between Professional, Formal, Friendly, Polite, Persuasive, and Apologetic tones.
                </p>
              </div>
            </article>

            {/* Feature 3 */}
            <article className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-low text-light-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  auto_fix_high
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Improve Existing Emails
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Paste any rough draft to shorten, expand, or elevate its clarity with side-by-side comparison.
                </p>
              </div>
            </article>

            {/* Feature 4 */}
            <article className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-low text-light-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  spellcheck
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Fix Grammar and Spelling
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Catch awkward phrasing, punctuation slips, and spelling errors automatically before sending.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
