import { createFileRoute } from "@tanstack/react-router";
import { BRAND, PARTNER, pageMeta } from "@/lib/site";
import { Cta, PageHero, SectionHead } from "@/components/sections";

export const Route = createFileRoute("/about")({
  head: () => pageMeta("About", `${BRAND} Media is a book promotion and publishing support studio led by ${BRAND} and ${PARTNER}.`),
  component: () => (
    <>
      <PageHero eyebrow="About" title={<>Good books. <em>Meaningful connections.</em></>} text={`${BRAND} Media brings stories out of the noise and into the places readers are looking.`} />
      <section className="container-x py-20">
        <SectionHead eyebrow="Who we are" title={<>A studio built by <em>two people</em> who love books.</>} text={`${BRAND} Media is led by ${BRAND}, Founder, and ${PARTNER}, Partner. Together they help authors and publishers prepare great books, build a stronger presence around them, and put them in front of readers who are already looking for stories like theirs.`} />
      </section>
      <Cta />
    </>
  ),
});
