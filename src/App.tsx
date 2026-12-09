import { useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { AboutFeaturesPage } from "./pages/AboutFeaturesPage";
import { EmailGeneratorPage } from "./pages/EmailGeneratorPage";
import { LandingPage } from "./pages/LandingPage";
import { RewriteEmailPage } from "./pages/RewriteEmailPage";
import type { EmailPurpose, PageId } from "./types";

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace("#", "").toLowerCase();
  if (hash === "generator" || hash === "rewrite" || hash === "about") {
    return hash;
  }
  return "home";
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [selectedPurpose, setSelectedPurpose] = useState<EmailPurpose | undefined>(undefined);
  const [generatorResetSignal, setGeneratorResetSignal] = useState(0);
  const [authNoticeVisible, setAuthNoticeVisible] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const titles: Record<PageId, string> = {
      home: "mAIl.karo — Write Better Emails in Seconds",
      generator: "Email Generator — mAIl.karo",
      rewrite: "Rewrite Email — mAIl.karo",
      about: "About & Features — mAIl.karo",
    };
    document.title = titles[activePage];
  }, [activePage]);

  const navigate = (page: PageId, options?: { purpose?: EmailPurpose }) => {
    if (options?.purpose) {
      setSelectedPurpose(options.purpose);
    }
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        activePage={activePage}
        onNavigate={(page) => navigate(page)}
        onOpenAuthNotice={() => setAuthNoticeVisible(true)}
        onNewDraft={() => setGeneratorResetSignal((prev) => prev + 1)}
      />

      <main className="flex-1">
        {activePage === "home" && (
          <LandingPage
            onNavigate={navigate}
            authNoticeVisible={authNoticeVisible}
            onDismissAuthNotice={() => setAuthNoticeVisible(false)}
          />
        )}
        {activePage === "generator" && (
          <EmailGeneratorPage
            initialPurpose={selectedPurpose}
            resetSignal={generatorResetSignal}
          />
        )}
        {activePage === "rewrite" && <RewriteEmailPage />}
        {activePage === "about" && <AboutFeaturesPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={(page) => navigate(page)} />
    </div>
  );
}
