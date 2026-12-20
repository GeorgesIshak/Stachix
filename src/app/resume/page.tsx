import type { Metadata } from "next";
import { parseResumeVariant, type ResumeLang, type ResumeVariant } from "@/data/resume";

export const metadata: Metadata = {
  title: "CV Preview",
  robots: { index: false, follow: false },
};

// Preview page for the CV. Edit src/data/resume.ts, then refresh this page.
export default async function ResumePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; v?: string }>;
}) {
  const { lang: langParam, v } = await searchParams;
  const lang: ResumeLang = langParam === "de" ? "de" : "en";
  const variant = parseResumeVariant(v);
  const query = (l: ResumeLang, vr: ResumeVariant) => `lang=${l}${vr === "wordpress" ? "&v=wordpress" : ""}`;

  const tab = (active: boolean, href: string, label: string) => (
    <a
      href={href}
      className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${
        active ? "bg-pink-600 text-white" : "border border-white/15 text-white/60 hover:text-white"
      }`}
    >
      {label}
    </a>
  );

  return (
    <main className="container-default relative flex min-h-screen flex-col gap-6 pb-16 pt-32 text-white">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {tab(variant === "fullstack", `/resume?${query(lang, "fullstack")}`, "Full-Stack")}
          {tab(variant === "wordpress", `/resume?${query(lang, "wordpress")}`, "WordPress")}
          <span className="mx-1 w-px bg-white/15" />
          {tab(lang === "en", `/resume?${query("en", variant)}`, "English")}
          {tab(lang === "de", `/resume?${query("de", variant)}`, "Deutsch")}
        </div>
        <a
          href={`/cv?${query(lang, variant)}&download`}
          className="rounded-full bg-white px-5 py-2 text-xs font-bold uppercase tracking-widest text-black hover:bg-pink-500 hover:text-white"
        >
          Download PDF
        </a>
      </div>

      <iframe
        key={`${lang}-${variant}`}
        src={`/cv?${query(lang, variant)}`}
        title="CV preview"
        className="h-[85vh] w-full rounded-2xl border border-white/10 bg-white"
      />
    </main>
  );
}
