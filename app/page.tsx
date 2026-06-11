import { SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/hero";
import { Premise } from "@/components/sections/premise";
import { WhatWeDo } from "@/components/sections/what-we-do";
import { HowWeWork } from "@/components/sections/how-we-work";
import { ByTheNumbers } from "@/components/sections/numbers";
import { Proof } from "@/components/sections/proof";
import { ContactForm } from "@/components/sections/contact-form";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Premise />
        <WhatWeDo />
        <HowWeWork />
        <ByTheNumbers />
        <Proof />
        <ContactForm />
      </main>
      <SiteFooter />
    </>
  );
}
