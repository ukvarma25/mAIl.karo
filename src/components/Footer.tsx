import type { PageId } from "../types";

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant py-gutter-lg">
      <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="font-headline text-title-md text-light-on-surface">
            mAIl.karo
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant">
            AI Email Writing Workspace
          </span>
        </div>
        <div className="flex items-center gap-gutter-lg">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("home");
            }}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap"
          >
            Home
          </a>
          <a
            href="#generator"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("generator");
            }}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap"
          >
            Generator
          </a>
          <a
            href="#rewrite"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("rewrite");
            }}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap"
          >
            Rewrite
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("about");
            }}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap"
          >
            About
          </a>
        </div>
      </div>
    </footer>
  );
}
