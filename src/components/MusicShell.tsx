import { MusicSideNav } from "./MusicSideNav";
import type { SiteSection } from "@/lib/types";

type Props = {
  children: React.ReactNode;
  sections: SiteSection[];
  activeSection?: string | null;
  brandTitle: string;
  tagline: string;
};

export function MusicShell({
  children,
  sections,
  activeSection,
  brandTitle,
  tagline,
}: Props) {
  return (
    <div className="site-shell">
      <MusicSideNav
        sections={sections}
        activeSection={activeSection}
        brandTitle={brandTitle}
        tagline={tagline}
      />
      <div className="site-main">
        {children}
        <footer className="site-footer">©{new Date().getFullYear()} False Equivalence.</footer>
      </div>
    </div>
  );
}
