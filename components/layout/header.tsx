
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    AudioLines,
    Menu,
    X,
} from "lucide-react";

const links = [
    { label: "Home", href: "/" },
    { label: "Studio", href: "/studio" },
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
];

export function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090a0c]/95 backdrop-blur-xl">
            <div className="container-site flex h-20 items-center justify-between gap-6">
                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-3"
                    onClick={() => setOpen(false)}
                >
                    <AudioLines className="h-9 w-9 text-[#d72638]" />

                    <div>
            <span className="font-display block text-3xl font-bold tracking-tight">
              NOCTURNE
            </span>
                        <span className="block text-[9px] tracking-[.36em] text-[#d72638]">
              RECORDING STUDIOS
            </span>
                    </div>
                </Link>

                <nav className="hidden items-center gap-7 lg:flex">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="font-display text-sm font-medium uppercase tracking-[.12em] text-zinc-300 transition hover:text-[#d72638]"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <Link
                    href="/book"
                    className="btn-primary hidden text-sm lg:inline-flex"
                >
                    Book a Session
                    <ArrowUpRight size={17} />
                </Link>

                <button
                    type="button"
                    className="p-2 lg:hidden"
                    aria-label={open ? "Close navigation" : "Open navigation"}
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X /> : <Menu />}
                </button>
            </div>

            {open && (
                <nav className="absolute left-0 right-0 top-20 flex flex-col gap-5 border-b border-white/10 bg-[#111215] p-7 lg:hidden">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="font-display text-lg uppercase tracking-wider"
                        >
                            {link.label}
                        </Link>
                    ))}

                    <Link
                        href="/book"
                        onClick={() => setOpen(false)}
                        className="btn-primary"
                    >
                        Book a Session
                        <ArrowUpRight size={18} />
                    </Link>
                </nav>
            )}
        </header>
    );
}
