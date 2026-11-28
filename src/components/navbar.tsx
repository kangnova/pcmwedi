"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { KULTUM_AKTIF } from "@/lib/kultum-flag";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/berita", label: "Berita" },
  { href: "/artikel", label: "Artikel" },
  { href: "/khutbah", label: "Khutbah" },
  { href: "/kultum", label: "Kultum" },
  { href: "/majelis", label: "Majelis" },
  { href: "/prm", label: "PRM" },
  { href: "/ortom", label: "Ortom" },
  { href: "/galeri", label: "Galeri" },
].filter((l) => KULTUM_AKTIF || l.href !== "/kultum");

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = open || scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b border-brand-mint bg-cream/95 shadow-lg shadow-brand-deeper/5 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-sm ring-1 ring-brand/15">
            <Image
              src="/logo.png"
              alt="Logo PCM Wedi"
              width={44}
              height={44}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="leading-tight">
            <span
              className={`block text-base font-extrabold tracking-tight transition-colors ${
                solid ? "text-brand-dark" : "text-white"
              }`}
            >
              PCM Wedi
            </span>
            <span
              className={`block text-[11px] font-medium transition-colors ${
                solid ? "text-zinc-500" : "text-white/70"
              }`}
            >
              Muhammadiyah Kecamatan Wedi
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                solid
                  ? "text-zinc-600 hover:bg-brand-mist hover:text-brand"
                  : "text-white/85 hover:bg-white/10 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/lautmu"
            className="hidden rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-brand/25 transition-all hover:-translate-y-0.5 hover:bg-brand-600 sm:inline-flex"
          >
            Lautmu
          </Link>
          <Link
            href="/infaq"
            className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-accent/25 transition-all hover:-translate-y-0.5 hover:bg-accent-600 sm:inline-flex"
          >
            Infaq
          </Link>
          <Link
            href="/#kontak"
            className={`hidden rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:inline-flex ${
              solid
                ? "border border-brand/20 text-brand hover:bg-brand-mist"
                : "border border-white/30 text-white hover:bg-white/10"
            }`}
          >
            Hubungi Kami
          </Link>

          {/* Hamburger */}
          <button
            type="button"
            aria-label="Buka menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden ${
              solid ? "text-brand-dark hover:bg-brand-mist" : "text-white hover:bg-white/10"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-6 w-6"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`transition-all duration-300 lg:hidden ${
          open
            ? "max-h-[calc(100dvh-4.5rem)] overflow-y-auto"
            : "max-h-0 overflow-hidden"
        }`}
      >
        <nav className="space-y-1 border-t border-brand-mint bg-cream px-5 py-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-brand-mist hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/lautmu"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-xl bg-brand px-4 py-3 text-center text-sm font-bold text-white"
          >
            Lautmu — Layanan Umat
          </Link>
          <Link
            href="/infaq"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-xl bg-accent px-4 py-3 text-center text-sm font-bold text-white"
          >
            Infaq
          </Link>
          <Link
            href="/#kontak"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-xl border border-brand/20 px-4 py-3 text-center text-sm font-semibold text-brand"
          >
            Hubungi Kami
          </Link>
        </nav>
      </div>
    </header>
  );
}
