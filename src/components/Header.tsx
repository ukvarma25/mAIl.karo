import { useState } from "react";
import type { PageId } from "../types";

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenAuthNotice?: () => void;
  onNewDraft?: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "generator", label: "Generator" },
  { id: "rewrite", label: "Rewrite" },
  { id: "about", label: "Features & About" },
];

export function Header({
  activePage,
  onNavigate,
  onOpenAuthNotice,
  onNewDraft,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav("home");
          }}
          className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md whitespace-nowrap shrink-0"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-primary text-light-on-primary">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              mail
            </span>
          </span>
          <span className="font-headline text-title-lg text-light-on-surface">
            mAIl.karo
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                className={`font-label text-label-lg transition-colors duration-150 ease-out whitespace-nowrap shrink-0 ${
                  isActive
                    ? "text-light-primary"
                    : "text-light-on-surface-variant hover:text-light-on-surface"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-gutter-sm shrink-0">
          {activePage === "home" && (
            <>
              <button
                type="button"
                onClick={onOpenAuthNotice}
                className="inline-flex items-center justify-center px-gutter-md py-2 rounded-md bg-transparent text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Login</span>
              </button>
              <button
                type="button"
                onClick={() => handleNav("generator")}
                className="inline-flex items-center justify-center px-gutter-md py-2 rounded-md bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Get Started</span>
              </button>
            </>
          )}

          {activePage === "generator" && (
            <>
              <button
                type="button"
                onClick={() => handleNav("rewrite")}
                className="inline-flex items-center justify-center px-gutter-md py-2 rounded-md bg-transparent text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Rewrite Mode</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onNewDraft) {
                    onNewDraft();
                  } else {
                    handleNav("generator");
                  }
                }}
                className="inline-flex items-center justify-center px-gutter-md py-2 rounded-md bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">New Draft</span>
              </button>
            </>
          )}

          {activePage === "rewrite" && (
            <button
              type="button"
              onClick={() => handleNav("generator")}
              className="inline-flex items-center justify-center px-gutter-md py-2 rounded-md bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">Generate New</span>
            </button>
          )}

          {activePage === "about" && (
            <button
              type="button"
              onClick={() => handleNav("generator")}
              className="inline-flex items-center justify-center px-gutter-md py-2 rounded-md bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">Start Writing</span>
            </button>
          )}
        </div>

        <button
          id="mobile-menu-btn"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-md"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  className={`px-gutter-sm py-2 rounded-md font-label text-label-lg ${
                    isActive
                      ? "bg-light-surface-container-low text-light-primary"
                      : "text-light-on-surface-variant hover:bg-light-surface-container-low"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {activePage === "home" && (
              <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuthNotice?.();
                  }}
                  className="flex-1 py-2.5 rounded-md border border-light-outline-variant font-label text-label-lg text-light-on-surface"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => handleNav("generator")}
                  className="flex-1 py-2.5 rounded-md bg-light-primary text-light-on-primary text-center font-label text-label-lg"
                >
                  Get Started
                </button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
