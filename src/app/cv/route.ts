import { renderResumePdf } from "@/lib/resume-pdf";
import { parseResumeVariant, type ResumeLang } from "@/data/resume";

export const runtime = "nodejs";

// GET /cv?lang=en|de[&v=wordpress]  →  always-up-to-date CV generated from src/data/resume.ts
export async function GET(request: Request) {
  const url = new URL(request.url);
  const lang: ResumeLang = url.searchParams.get("lang") === "de" ? "de" : "en";
  const variant = parseResumeVariant(url.searchParams.get("v"));
  const download = url.searchParams.has("download");

  const pdf = await renderResumePdf(lang, variant);
  const suffix = variant === "wordpress" ? "-WordPress" : "";
  const fileName = lang === "de" ? `Georges-Ishak-Lebenslauf${suffix}.pdf` : `Georges-Ishak-CV${suffix}.pdf`;

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${fileName}"`,
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "noindex",
    },
  });
}
