import { localizedMetadata } from "@/lib/i18n/server";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { Chapter } from "@/components/chapter/chapter";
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
      {/* The Overture plate, then six chapter plates, each opened and closed
          by a ratcheting iris; the moon on each plate's crest and dial waxes
          from crescent to full at Commission (TASK-illuminated-homepage-chapters.md).
          `station` indexes PHASE_STATIONS; `analytics` keeps the
          home-section-reached enum the live dashboard already reads. */}
      <main className="flex flex-col">
        <Hero />
        <Chapter id="manifesto" numeral="I" label="Manifesto" station={1} keyframe={1} analytics="about">
          <Manifesto />
        </Chapter>
        <Chapter id="work" numeral="II" label="The Work" station={2} keyframe={2} analytics="work">
          <TheWork />
        </Chapter>
        <Chapter id="make" aliases={["services"]} numeral="III" label="What I make" station={3} keyframe={3} analytics="services">
          <WhatIMake />
        </Chapter>
        <Chapter id="process" numeral="IV" label="Process" station={4} keyframe={4} analytics="process" heightMultiplier={2.4}>
          <Process />
        </Chapter>
        <Chapter id="engagements" aliases={["pricing"]} numeral="V" label="Engagements" station={5} keyframe={5} analytics="pricing">
          <Engagements />
        </Chapter>
        <Chapter id="commission" numeral="VI" label="Commission" station={6} keyframe={6} close={false} heightMultiplier={1.6}>
          <Commission email={agencyEmail} />
        </Chapter>
      </main>
      <SiteFooter />
    </>
  );
}
