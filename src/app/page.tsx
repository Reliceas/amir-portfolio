import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { ProjectIndex } from "@/components/project-index";
import { Manifest } from "@/components/manifest";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { SectionPunctuation } from "@/components/section-punctuation";
import { dict } from "@/lib/i18n";
import { getServerLang } from "@/lib/i18n-server";

export default async function HomePage() {
  const lang = await getServerLang();
  const t = dict[lang];
  return (
    <main className="flex-1">
      <Hero lang={lang} />

      <SectionHeader
        no={t.section01.number}
        title={t.section.work.title}
        subtitle={t.section.work.subtitle}
      />
      <ProjectIndex lang={lang} />

      <SectionPunctuation />

      <SectionHeader
        no={t.section02.number}
        title={t.section.manifest.title}
        subtitle={t.section.manifest.subtitle}
      />
      <Manifest lang={lang} />

      <SectionPunctuation />

      <SectionHeader no={t.section03.number} title={t.section.contact.title} />
      <Contact lang={lang} />

      <Footer lang={lang} />
    </main>
  );
}
