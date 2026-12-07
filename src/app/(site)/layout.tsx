import { SiteShell } from "@/components/marketing/conduit-site/SiteShell";

export default function PublicSiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell>{children}</SiteShell>;
}
