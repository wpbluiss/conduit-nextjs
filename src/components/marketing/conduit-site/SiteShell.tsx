"use client";

import { Arrow } from "@/components/marketing/conduit-site/Arrow";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import s from "./site.module.css";

const navigation = [
  ["/services", "Services"],
  ["/work", "Our work"],
  ["/approach", "Approach"],
  ["/about", "About"],
] as const;

function NavLinks({ path }: { path: string }) {
  return navigation.map(([href, text]) => (
    <Link key={href} href={href} aria-current={path === href ? "page" : undefined} data-active={path === href || path.startsWith(href + "/")}>{text}</Link>
  ));
}

export function SiteShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  return (
    <div className={s.site}>
      <header className={s.header}>
        <div className={s.frame}>
          <Link href="/" aria-label="Conduit AI home"><Image src="/conduit-wordmark-black.png" alt="Conduit AI" width={152} height={27} priority /></Link>
          <nav className={s.desktopNav} aria-label="Main navigation"><NavLinks path={path} /></nav>
          <Link href="/contact" className={s.topCta}>Talk to Luis <Arrow /></Link>
          <details className={s.mobileNav} key={path}>
            <summary>Menu</summary>
            <nav aria-label="Mobile navigation"><NavLinks path={path} /><Link href="/contact">Contact</Link><Link href="/faq">FAQs</Link></nav>
          </details>
        </div>
      </header>
      <main>{children}</main>
      <footer className={s.footer}>
        <div className={s.footerTop}>
          <div><Link href="/" aria-label="Conduit AI home"><Image src="/conduit-wordmark-black.png" alt="Conduit AI" width={141} height={25} /></Link><p>West Palm Beach, Florida<br />Working with teams across the U.S.</p></div>
          <nav aria-label="Services and company"><strong>Company</strong><Link href="/services">Services</Link><Link href="/work">Our work</Link><Link href="/pricing">Pricing</Link><Link href="/contact">Contact</Link></nav>
          <nav aria-label="Resources"><strong>Resources</strong><Link href="/resources">Articles and resources</Link><Link href="/faq">FAQs</Link><Link href="/trust">Data and security</Link><Link href="/partners">Partner referrals</Link></nav>
          <nav aria-label="Legal"><strong>Legal</strong><Link href="/legal/privacy">Privacy</Link><Link href="/legal/terms">Terms</Link><Link href="/legal/acceptable-use">Acceptable use</Link></nav>
        </div>
        <div className={s.footerBottom}><span>© 2026 Conduit AI LLC</span><a href="mailto:luis@conduitai.io">luis@conduitai.io</a></div>
      </footer>
    </div>
  );
}
