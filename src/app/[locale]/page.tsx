import { localizedMetadata } from "@/lib/i18n/server";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { HomeStage } from "@/components/chapter/home-stage";
import { Commission } from "@/components/homepage/commission";
import { Engagements } from "@/components/homepage/engagements";
import { Hero } from "@/components/homepage/hero";
import { Manifesto } from "@/components/homepage/manifesto";
import { Process } from "@/components/homepage/process";
import { TheWork } from "@/components/homepage/the-work";
import { WhatIMake } from "@/components/homepage/what-i-make";

export async function generateMetadata() {
  return localizedMetadata({ title: { absolute: "Blessed Moon Studio" } }, "/");
}

export default async function Home() {
  const agencyEmail = process.env.AGENCY_CONTACT_EMAIL?.trim() || null;
  return (
    <>
      <SiteNav />
      {/* The Overture plate, then ONE stage holding six chapters: the plate
          stays pinned while the machine takes one chapter apart and
          assembles the next, and the crest's moon waxes from crescent to full
          at Commission (TASK-illuminated-homepage-chapters.md, third pass).
          `analytics` keeps the home-section-reached enum the live dashboard
          already reads. */}
      <main className="flex flex-col">
        <Hero />
        <HomeStage
          chapters={[
            { id: "manifesto", numeral: "I", label: "Manifesto", keyframe: 1, analytics: "about", content: <Manifesto /> },
            { id: "work", numeral: "II", label: "The Work", keyframe: 2, analytics: "work", content: <TheWork /> },
            { id: "make", aliases: ["services"], numeral: "III", label: "What I make", keyframe: 3, analytics: "services", content: <WhatIMake /> },
            { id: "process", numeral: "IV", label: "Process", keyframe: 4, analytics: "process", content: <Process /> },
            { id: "engagements", aliases: ["pricing"], numeral: "V", label: "Engagements", keyframe: 5, analytics: "pricing", content: <Engagements /> },
            { id: "commission", numeral: "VI", label: "Commission", keyframe: 6, content: <Commission email={agencyEmail} /> },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  );
}
