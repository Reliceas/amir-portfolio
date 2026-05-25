import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { ProjectIndex } from "@/components/project-index";
import { Manifest } from "@/components/manifest";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main className="flex-1">
      <Hero />

      <SectionHeader
        no="01"
        title="Selected Work."
        subtitle="Four entries. Each a small, complete answer to a private question — from a clinical website that reads like a magazine, to a face-rating app that talks to the Russian-speaking internet."
      />
      <ProjectIndex />

      <SectionHeader
        no="02"
        title="Manifest."
        subtitle="A short paragraph in lieu of a CV. The longer version is best read over coffee."
      />
      <Manifest />

      <SectionHeader no="03" title="Contact." />
      <Contact />

      <Footer />
    </main>
  );
}
