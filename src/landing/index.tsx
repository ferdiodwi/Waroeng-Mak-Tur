"use client";

import { useRef, type ComponentType } from "react";
import "./styles.css";
import { site } from "./content/site";
import { Navbar, Footer } from "./frame";
import { Hero, Signature, Spice, About, Catalog, Faq, Location } from "./sections";
import { Gallery, Reviews } from "./carousels";
import { usePageMotion } from "./gsap/use-page-motion";
import {
  blockRenderKey,
  sortedBlocks,
  type SectionComponentProps,
} from "./lib/helpers";

const views: Record<string, ComponentType<SectionComponentProps>> = {
  beranda: Hero,
  andalan: Signature,
  pedas: Spice,
  tentang: About,
  menu: Catalog,
  galeri: Gallery,
  ulasan: Reviews,
  faq: Faq,
  lokasi: Location,
};

export function Landing() {
  const rootRef = useRef<HTMLElement>(null);
  usePageMotion(rootRef);

  const pages = [...(site.pages ?? [])].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0),
  );

  return (
    <>
    <Navbar />
    <main
      ref={rootRef}
      id="main-content"
      tabIndex={-1}
      className="waroeng-landing focus:outline-none"
    >
      {pages.map((page, pIdx) =>
        [...(page.sections ?? [])]
          .filter((section) => section.is_active !== false)
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((section, sIdx) => {
            const View = section.type ? views[section.type] : undefined;
            if (!View) return null;
            return sortedBlocks(section.blocks).map((block, bIdx) => (
              <View
                key={blockRenderKey(pIdx, sIdx, bIdx)}
                section={section}
                block={block}
              />
            ));
          }),
      )}
    </main>
    <Footer />
    </>
  );
}

export default Landing;
