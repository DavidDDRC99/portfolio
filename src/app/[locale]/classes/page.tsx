import type { Metadata } from "next";
import { getContent, getDict, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { tutoringProfileUrl } from "@/lib/site";
import { Container, PageTitle } from "@/components/ui/Container";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale).classes;
  return pageMeta(locale, "/classes/", t.eyebrow, t.metaDescription);
}

/**
 * Private-lessons offer. Content is based on the tusclasesparticulares.com
 * profile, which is linked for reviews and availability.
 */
export default async function ClassesPage({ params }: Props) {
  const { locale } = await params;
  const { contact } = getContent(locale);
  const t = getDict(locale).classes;
  const mail = contact.email ? `mailto:${contact.email}?subject=${encodeURIComponent(t.mailSubject)}` : null;

  return (
    <>
      <PageTitle eyebrow={t.eyebrow} title={t.title} muted={t.muted}>
        <p>{t.lead}</p>
        <p className="mt-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-warm/10 px-3 py-1 font-mono text-[12px] uppercase tracking-[0.08em] text-warm">
            <span className="h-1.5 w-1.5 rounded-full bg-warm" aria-hidden />
            {t.status}
          </span>
        </p>
      </PageTitle>

      <Container as="section" className="pb-10">
        <dl className="mb-14 grid grid-cols-2 gap-3 lg:grid-cols-4" data-reveal>
          {t.facts.map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-ink-600 p-5 sm:p-6">
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="block text-[28px] font-bold leading-none tracking-[-0.03em] text-fog-50 sm:text-[36px]">{value}</span>
                <span className="mt-2 block text-sm text-fog-400">{label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <h2 className="label mb-5">{t.subjectsKicker}</h2>
        <div className="grid gap-3 sm:grid-cols-3" data-reveal>
          {t.subjects.map(([title, body]) => (
            <div key={title} className="flex flex-col justify-between gap-8 rounded-2xl bg-ink-850 p-6 sm:p-8">
              <h3 className="text-2xl font-bold tracking-[-0.03em] text-fog-50 sm:text-[28px]">{title}</h3>
              <p className="text-[15px] leading-relaxed text-fog-300">{body}</p>
            </div>
          ))}
        </div>
        <p className="mb-14 mt-4 text-sm text-fog-400">{t.subjectsNote}</p>

        <h2 className="label mb-5">{t.methodKicker}</h2>
        <div className="mb-14 grid gap-3 lg:grid-cols-[1.1fr_1fr]" data-reveal>
          <div className="flex flex-col gap-3">
            <p className="rounded-2xl bg-ink-850 p-6 text-[17px] leading-relaxed text-fog-200 sm:p-8">{t.methodLead}</p>
            <div className="overflow-hidden rounded-2xl bg-[#f6eee6]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/home/classes.webp" alt="" className="h-full max-h-[320px] w-full object-cover object-[50%_42%]" />
            </div>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {t.method.map(([title, body], i) => (
              <li key={title} className="rounded-2xl border border-ink-600 p-6">
                <span className="font-mono text-[12px] text-fog-500">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-fog-50">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fog-400">{body}</p>
              </li>
            ))}
          </ol>
        </div>

        <h2 className="label mb-5">{t.practicalKicker}</h2>
        <dl className="mb-14 grid gap-x-10 border-t border-ink-600 sm:grid-cols-2" data-reveal>
          {t.practical.map(([term, desc]) => (
            <div key={term} className="grid gap-1 border-b border-ink-600 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
              <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-fog-500 sm:pt-1">{term}</dt>
              <dd className="text-[15px] leading-relaxed text-fog-200">{desc}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col justify-between gap-6 rounded-2xl bg-ink-850 p-6 sm:flex-row sm:items-end sm:p-8" data-reveal>
          <div>
            <p className="label mb-3">{t.profileKicker}</p>
            <p className="text-2xl font-bold tracking-[-0.03em] text-fog-50">
              <span className="text-warm" aria-hidden>★★★★★ </span>
              {t.profileTitle}
            </p>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-fog-300">{t.profileBody}</p>
          </div>
          <a
            href={tutoringProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-fog-50 px-5 py-3 text-sm font-medium text-fog-50 transition-transform hover:-translate-y-0.5 sm:self-auto"
          >
            {t.profileButton} <span aria-hidden>↗</span>
          </a>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-8 rounded-[28px] bg-signal p-6 text-white sm:flex-row sm:items-end sm:p-10" data-reveal>
          <div>
            <p className="display text-[40px] sm:text-[56px]">{t.ctaTitle}</p>
            <p className="mt-4 max-w-md text-white/80">{t.ctaBody}</p>
          </div>
          {mail && (
            <a href={mail} className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-5 py-3 text-sm font-medium text-fog-50 transition-transform hover:-translate-y-0.5 sm:self-auto">
              {t.ctaButton} <span aria-hidden>↗</span>
            </a>
          )}
        </div>
      </Container>
    </>
  );
}
