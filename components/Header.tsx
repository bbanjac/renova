"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { PARTNER_NAV, PARTNER_PATHS } from "@/lib/partner";
import { SERVICES } from "@/lib/services";
import { PHONE_HREF, PHONE_LABEL } from "@/lib/site";
import { Arrow } from "./ui";

function normalize(path: string | null): string {
  return (path ?? "/").replace(/\/+$/, "") || "/";
}

function SectionLink({
  isHome,
  id,
  onClick,
  children,
}: {
  isHome: boolean;
  id: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  if (isHome) {
    return (
      <a href={`#${id}`} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={`/#${id}`} onClick={onClick}>
      {children}
    </Link>
  );
}

type DdItem = { name: string; href: string; tag?: string };

function NavDropdown({
  label,
  items,
  pathname,
  current,
  open,
  onToggle,
  onClose,
  btnRef,
}: {
  label: string;
  items: DdItem[];
  pathname: string;
  current: boolean;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  btnRef: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <div
      className={["dd", current ? "cur" : "", open ? "open" : ""].filter(Boolean).join(" ")}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          onClose();
          btnRef.current?.focus();
        }
      }}
    >
      <button ref={btnRef} type="button" aria-expanded={open} aria-haspopup="true" onClick={onToggle}>
        {label} ▾
      </button>
      <div className="dd-menu">
        {items.map((it) => (
          <Link
            key={it.name}
            href={it.href}
            aria-current={normalize(it.href) === pathname ? "page" : undefined}
          >
            {it.name}
            {it.tag && <span>{it.tag}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}

const LEISTUNGEN_ITEMS: DdItem[] = SERVICES.map((s) => ({ name: s.name, href: `/${s.slug}/`, tag: s.num }));
const PARTNER_ITEMS: DdItem[] = PARTNER_NAV.map((p, i) => ({ ...p, tag: i > 0 ? "0" + i : undefined }));

export default function Header() {
  const pathname = normalize(usePathname());
  const isHome = pathname === "/";
  const isService = SERVICES.some((s) => pathname === `/${s.slug}`);
  const isPartner = PARTNER_PATHS.includes(pathname);
  const isKontakt = pathname === "/kontakt";

  const [menuOpen, setMenuOpen] = useState(false);
  const [openDd, setOpenDd] = useState<"leistungen" | "partner" | null>(null);
  const leistBtn = useRef<HTMLButtonElement>(null);
  const partnerBtn = useRef<HTMLButtonElement>(null);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setOpenDd(null);
  }

  useEffect(() => {
    const el = document.activeElement;
    if (el instanceof HTMLElement && el.closest(".hdr, .mnav")) el.blur();
  }, [pathname]);

  useLayoutEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if ([leistBtn, partnerBtn].some((b) => b.current?.contains(e.target as Node))) return;
      setOpenDd(null);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const closeDd = () => setOpenDd(null);

  return (
    <>
      <header className="hdr">
        <Link className="logo" href="/" aria-label="RENOVA Objektservice – zur Startseite">
          <img className="ld" src="/assets/img/logo-dark.png" alt="RENOVA Objektservice" width={213} height={34} />
          <img className="lw" src="/assets/img/logo-light.png" alt="" width={213} height={34} />
        </Link>
        <nav className="mainnav" aria-label="Hauptnavigation">
          <NavDropdown
            label="Leistungen"
            items={LEISTUNGEN_ITEMS}
            pathname={pathname}
            current={isService}
            open={openDd === "leistungen"}
            onToggle={() => setOpenDd((o) => (o === "leistungen" ? null : "leistungen"))}
            onClose={closeDd}
            btnRef={leistBtn}
          />
          <NavDropdown
            label="Für Partner"
            items={PARTNER_ITEMS}
            pathname={pathname}
            current={isPartner}
            open={openDd === "partner"}
            onToggle={() => setOpenDd((o) => (o === "partner" ? null : "partner"))}
            onClose={closeDd}
            btnRef={partnerBtn}
          />
          <SectionLink isHome={isHome} id="ueber-uns">
            Über uns
          </SectionLink>
          <SectionLink isHome={isHome} id="ablauf">
            Ablauf
          </SectionLink>
          <Link href="/kontakt/" aria-current={isKontakt ? "page" : undefined}>
            Kontakt
          </Link>
        </nav>
        <div className="hdr-right">
          <Link className="pill blk" href="/kontakt/">
            Angebot anfordern
            <i>
              <Arrow />
            </i>
          </Link>
          <button
            className="burger"
            type="button"
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={menuOpen}
            aria-controls="mnav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span></span>
          </button>
        </div>
      </header>
      <nav className="mnav" id="mnav" aria-label="Mobile Navigation">
        <Link href="/" onClick={closeMenu}>
          Startseite
        </Link>
        <span className="osw">Leistungen</span>
        {SERVICES.map((s) => (
          <Link key={s.slug} className="sub" href={`/${s.slug}/`} onClick={closeMenu}>
            {s.name}
          </Link>
        ))}
        <span className="osw">Für Partner</span>
        {PARTNER_NAV.map((p) => (
          <Link key={p.name} className="sub" href={p.href} onClick={closeMenu}>
            {p.name}
          </Link>
        ))}
        <span className="osw">Unternehmen</span>
        <SectionLink isHome={isHome} id="ueber-uns" onClick={closeMenu}>
          Über uns
        </SectionLink>
        <SectionLink isHome={isHome} id="ablauf" onClick={closeMenu}>
          Ablauf
        </SectionLink>
        <Link href="/kontakt/" onClick={closeMenu}>
          Kontakt &amp; Anfrage
        </Link>
        <a href={PHONE_HREF} onClick={closeMenu}>
          {PHONE_LABEL}
        </a>
      </nav>
    </>
  );
}
