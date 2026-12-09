import type { EmailPurpose, PageId } from "../types";

interface AboutFeaturesPageProps {
  onNavigate: (page: PageId, options?: { purpose?: EmailPurpose }) => void;
}

export function AboutFeaturesPage({ onNavigate }: AboutFeaturesPageProps) {
  return (
    <>
      {/* Intro Section */}
      <section className="py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <span className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary font-label text-label-md">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                verified
              </span>
              <span>About mAIl.karo</span>
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Clear communication for every stage of your career.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              mAIl.karo helps you get past the blank page. Instead of spending twenty minutes wording a sensitive request or double-checking grammar, you focus on your core message while our workspace shapes the structure and tone.
            </p>
          </div>
        </div>
      </section>

      {/* Audience Benefits Grid */}
      <section className="py-gutter-xl bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Built for Students, Job Seekers, and Professionals
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Purpose-driven presets and tone controls tailored to real-world situations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
            {/* Students */}
            <article className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <div className="flex flex-col gap-gutter-md">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-low text-light-primary">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    school
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Students
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Write respectful emails to professors, request recommendation letters, apply for internships, or submit college administrative requests without second-guessing your phrasing.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("generator", { purpose: "Internship Request" })}
                className="inline-flex items-center self-start gap-gutter-xs font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
              >
                <span>Try Internship Request</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>

            {/* Job Seekers */}
            <article className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <div className="flex flex-col gap-gutter-md">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-low text-light-primary">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    work
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Job Seekers
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Stand out in crowded hiring inboxes with concise application emails, polite interview follow-ups, and thoughtful thank-you notes that highlight your experience.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("generator", { purpose: "Job Application" })}
                className="inline-flex items-center self-start gap-gutter-xs font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
              >
                <span>Draft Job Application</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>

            {/* Professionals */}
            <article className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <div className="flex flex-col gap-gutter-md">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-low text-light-primary">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    business_center
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Professionals
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Save hours every week on meeting requests, client updates, leave notices, and formal escalations—or tighten wordy drafts in seconds with Rewrite mode.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("rewrite")}
                className="inline-flex items-center self-start gap-gutter-xs font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
              >
                <span>Polish Existing Draft</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg">
          <div className="p-gutter-xl rounded-xl bg-light-primary text-light-on-primary flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg shadow-md">
            <div className="flex flex-col gap-gutter-xs max-w-xl">
              <h2 className="font-headline text-title-lg md:text-headline-md text-light-on-primary">
                Ready to write your next email?
              </h2>
              <p className="font-body text-body-md text-light-on-primary-container">
                Open the generator to draft from scratch, or paste a rough message into Rewrite mode.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate("generator")}
                className="px-gutter-lg py-3 rounded-md bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
              >
                Start Writing
              </button>
              <button
                type="button"
                onClick={() => onNavigate("rewrite")}
                className="px-gutter-lg py-3 rounded-md border border-light-on-primary/40 text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
              >
                Try Rewrite
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
