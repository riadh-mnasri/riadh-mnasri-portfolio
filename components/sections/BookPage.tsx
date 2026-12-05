import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { BookOpen, Check } from "lucide-react";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import type { BookPageContent } from "@/lib/content/livre";

const GOLD = "#D4AF37";

export function BookPage({ content, locale }: { content: BookPageContent; locale: string }) {
  const firstChapter = content.parts.map((_, i) =>
    content.parts.slice(0, i).reduce((total, p) => total + p.chapters.length, 1),
  );

  return (
    <>
      <header
        className="sticky top-0 z-50"
        style={{ background: "rgba(10,10,15,0.92)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" locale={locale} className="text-sm text-[#94A3B8] hover:text-[#F1F5F9] transition-colors">
            {content.backLabel}
          </Link>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16">
        <section className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 items-center mb-24">
          <div className="mx-auto w-full max-w-sm">
            <Image
              src="/livre/couverture.jpg"
              alt={content.coverAlt}
              width={1200}
              height={1800}
              priority
              className="w-full h-auto rounded-lg"
              style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)" }}
            />
          </div>

          <div>
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
              style={{ background: "rgba(212,175,55,0.1)", color: GOLD, border: "1px solid rgba(212,175,55,0.2)" }}
            >
              <BookOpen size={14} /> {content.badge}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#F1F5F9] leading-tight mb-4">
              {content.title}
              <span className="gradient-text">{content.titleHighlight}</span>
            </h1>
            <p className="text-[#94A3B8] text-lg mb-8">{content.subtitle}</p>

            <p className="text-2xl font-semibold text-[#F1F5F9] mb-6 leading-snug">
              {content.hook[0]}
              <br />
              <span style={{ color: GOLD }}>{content.hook[1]}</span>
            </p>
            {content.paragraphs.map((p) => (
              <p key={p} className="text-[#CBD5E1] leading-relaxed mb-4">
                {p}
              </p>
            ))}
            <p className="text-sm text-[#94A3B8] mt-6">{content.release}</p>
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-8 mb-24">
          <div className="glass rounded-2xl p-8">
            <h2 className="text-xl font-bold text-[#F1F5F9] mb-6">{content.learnTitle}</h2>
            <ul className="space-y-3">
              {content.learn.map((item) => (
                <li key={item} className="flex gap-3 text-[#CBD5E1]">
                  <Check size={18} className="flex-shrink-0 mt-0.5" style={{ color: GOLD }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-2xl p-8 flex flex-col justify-between gap-8">
            <p className="text-[#CBD5E1] leading-relaxed">{content.audience}</p>
            <div className="flex flex-wrap gap-2">
              {content.features.map((f) => (
                <span
                  key={f}
                  className="px-3 py-1.5 rounded-full text-sm"
                  style={{ background: "rgba(255,255,255,0.04)", color: "#F1F5F9", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-24">
          <h2 className="text-3xl font-bold text-[#F1F5F9] mb-2 text-center">{content.tocTitle}</h2>
          {content.tocNote && <p className="text-center text-sm text-[#94A3B8] mb-2">{content.tocNote}</p>}
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {content.parts.map((part, partIndex) => (
              <div key={part.title} className="glass rounded-2xl p-6">
                <p className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: GOLD }}>
                  {part.label}
                </p>
                <h3 className="text-lg font-bold text-[#F1F5F9] mb-4">{part.title}</h3>
                <ol className="space-y-2">
                  {part.chapters.map((chapter, chapterIndex) => {
                    return (
                      <li key={chapter} className="flex gap-3 text-sm text-[#CBD5E1]">
                        <span className="w-6 flex-shrink-0 text-right font-semibold" style={{ color: GOLD }}>
                          {firstChapter[partIndex] + chapterIndex}
                        </span>
                        <span>{chapter}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section className="glass rounded-2xl p-8 flex flex-col sm:flex-row gap-6 items-center mb-12">
          <Image
            src="/riadh-photo.jpg"
            alt="Riadh MNASRI"
            width={112}
            height={112}
            className="rounded-full object-cover w-28 h-28 flex-shrink-0"
          />
          <div>
            <h2 className="text-lg font-bold text-[#F1F5F9] mb-2">{content.authorTitle} · Riadh MNASRI</h2>
            <p className="text-[#CBD5E1] leading-relaxed">{content.authorBio}</p>
          </div>
        </section>

        <p className="text-xs text-[#64748B] text-center">{content.disclaimer}</p>
      </main>
    </>
  );
}
