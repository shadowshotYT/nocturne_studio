
import Link from "next/link";

import {
    AudioLines,
    ArrowUpRight,
} from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-[#090a0c]">
            <div className="container-site grid gap-12 py-16 md:grid-cols-4">

                {/* Studio Branding */}
                <div className="md:col-span-2">
                    <div className="flex items-center gap-3">
                        <AudioLines
                            size={32}
                            className="text-[#d72638]"
                        />

                        <span className="font-display text-3xl font-bold uppercase">
              NOCTURNE
            </span>
                    </div>

                    <p className="mt-6 max-w-sm text-sm leading-8 text-zinc-400">
                        Recording, production, mixing and mastering
                        for metalcore, djent, progressive metal and
                        modern heavy music.
                    </p>

                    {/* Social Media Links */}
                    <div className="mt-8 flex items-center gap-5">

                        {/* Instagram */}
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="text-zinc-400 transition-colors duration-200 hover:text-[#d72638]"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <rect
                                    x="2"
                                    y="2"
                                    width="20"
                                    height="20"
                                    rx="5"
                                />
                                <circle
                                    cx="12"
                                    cy="12"
                                    r="4"
                                />
                                <circle
                                    cx="17.5"
                                    cy="6.5"
                                    r="1"
                                    fill="currentColor"
                                    stroke="none"
                                />
                            </svg>
                        </a>

                        {/* YouTube */}
                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="YouTube"
                            className="text-zinc-400 transition-colors duration-200 hover:text-[#d72638]"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                            </svg>
                        </a>

                    </div>
                </div>

                {/* Explore Navigation */}
                <div>
                    <h3 className="font-display mb-6 text-lg font-semibold uppercase tracking-wider">
                        Explore
                    </h3>

                    <div className="flex flex-col gap-4 text-sm text-zinc-400">
                        <Link
                            href="/studio"
                            className="transition hover:text-white"
                        >
                            The Studio
                        </Link>

                        <Link
                            href="/services"
                            className="transition hover:text-white"
                        >
                            Services
                        </Link>

                        <Link
                            href="/portfolio"
                            className="transition hover:text-white"
                        >
                            Our Work
                        </Link>

                        <Link
                            href="/pricing"
                            className="transition hover:text-white"
                        >
                            Pricing
                        </Link>
                    </div>
                </div>

                {/* Booking & Information */}
                <div>
                    <h3 className="font-display mb-6 text-lg font-semibold uppercase tracking-wider">
                        Get Started
                    </h3>

                    <div className="flex flex-col gap-4 text-sm text-zinc-400">

                        <Link
                            href="/book"
                            className="flex items-center gap-2 transition hover:text-white"
                        >
                            Book a Session
                            <ArrowUpRight size={15} />
                        </Link>

                        <Link
                            href="/contact"
                            className="transition hover:text-white"
                        >
                            Contact Us
                        </Link>

                        <Link
                            href="/terms"
                            className="transition hover:text-white"
                        >
                            Terms & Conditions
                        </Link>

                        <Link
                            href="/privacy"
                            className="transition hover:text-white"
                        >
                            Privacy Policy
                        </Link>

                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-white/10 py-6">
                <div className="container-site flex flex-col justify-between gap-3 text-xs text-zinc-500 md:flex-row">

                    <p>
                        © 2026 NOCTURNE Recording Studios.
                        All rights reserved.
                    </p>

                    <p className="font-display uppercase tracking-[0.2em]">
                        Built For Heavy.
                    </p>

                </div>
            </div>
        </footer>
    );
}
