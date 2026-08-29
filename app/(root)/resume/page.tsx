import { Metadata } from "next";
import Link from "next/link";

import PageContainer from "@/components/common/page-container";
import { pagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: pagesConfig.resume.metadata.title,
  description: pagesConfig.resume.metadata.description,
};

export default function ResumePage() {
  const resumeFileName = `${siteConfig.authorName.replace(/\s+/g, "_")}_Resume.pdf`;

  return (
    <PageContainer
      title={pagesConfig.resume.title}
      description={pagesConfig.resume.description}
    >
      <div className="flex flex-col items-center gap-6 w-full">
        {/* Download Button */}
        <Link
          href="/Cv_updated.pdf"
          download={resumeFileName}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-lg shadow-primary/20 hover:opacity-90 hover:shadow-primary/40 transition-all"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download Resume (PDF)
        </Link>

        {/* PDF Embed Preview */}
        <div className="w-full rounded-2xl overflow-hidden border border-border/60 shadow-xl bg-card/40 backdrop-blur-sm">
          <iframe
            src="/Cv_updated.pdf"
            title="Zunaid Mullick Resume"
            className="w-full min-h-[80vh]"
            style={{ border: "none" }}
          />
        </div>
      </div>
    </PageContainer>
  );
}

