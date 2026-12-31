
import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    AudioWaveform,
    Guitar,
    Headphones,
    Mic2,
    Music2,
    SlidersHorizontal,
} from "lucide-react";

import { studioServices } from "@/lib/services";

export const metadata: Metadata = {
    title: "Recording Studio Services | NOCTURNE",
    description:
        "Explore recording, mixing, mastering, guitar production, drum production and editing services at NOCTURNE.",
};

const icons = [
    Mic2,
    Headphones,
    Guitar,
    AudioWaveform,
    Music2,
    SlidersHorizontal,
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-[#080808] text-white">
            <section className="relative overflow-hidden border-b border-white/10 px-6 pb-20 pt-32 md:pb-28 md:pt-44">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(215,38,56,0.14),transparent_55%)]" />

                <div className="relative mx-auto max-w-7xl">
                    <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-[#d72638]">
                        NOCTURNE / OUR SERVICES
                    </p>

                    <h1 className="max-w-5xl font-display text-6xl font-bold uppercase leading-[0.95] tracking-tight md:text-8xl">
                        YOUR SOUND.
                        <br />
                        <span className="text-[#d72638]">NO COMPROMISE.</span>
                    </h1>

                    <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400">
                        From the first demo to the final master, we focus on
                        the detail, energy and impact that modern heavy music
                        demands.
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link
                            href="/book"
                            className="inline-flex items-center gap-3 bg-[#d72638] px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#b91f30]"
                        >
                            Book a Session
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-3 border border-white/20 px-7 py-4 text-sm font-bold uppercase tracking-wider transition hover:border-[#d72638]"
                        >
                            Discuss a Project
                        </Link>
                    </div>
                </div>
            </section>

            <section className="px-6 py-24 md:py-32">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-14 max-w-3xl">
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#d72638]">
                            WHAT WE DO
                        </p>

                        <h2 className="font-display text-4xl font-bold uppercase md:text-6xl">
                            BUILT FOR
                            <span className="text-[#d72638]"> HEAVY MUSIC.</span>
                        </h2>

                        <p className="mt-6 leading-relaxed text-zinc-400">
                            Explore our production services and find the right
                            approach for your next release.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {studioServices.map((service, index) => {
                            const Icon = icons[index];

                            return (
                                <Link
                                    key={service.slug}
                                    href={`/services/${service.slug}`}
                                    className="group relative flex min-h-[340px] flex-col overflow-hidden border border-white/10 bg-[#111111] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#d72638]/60"
                                >
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(215,38,56,0.09),transparent_60%)] opacity-0 transition group-hover:opacity-100" />

                                    <div className="relative flex flex-1 flex-col">
                                        <div className="mb-10 flex items-start justify-between">
                                            <Icon
                                                size={34}
                                                strokeWidth={1.5}
                                                className="text-[#d72638]"
                                            />

                                            <span className="font-mono text-xs text-zinc-600">
                        0{index + 1}
                      </span>
                                        </div>

                                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#d72638]">
                                            {service.eyebrow}
                                        </p>

                                        <h3 className="font-display text-3xl font-bold uppercase">
                                            {service.title}
                                        </h3>

                                        <p className="mt-4 leading-relaxed text-zinc-400">
                                            {service.description}
                                        </p>

                                        <div className="mt-auto flex items-center gap-2 pt-8 text-xs font-bold uppercase tracking-widest transition group-hover:text-[#d72638]">
                                            Explore Service
                                            <ArrowRight
                                                size={16}
                                                className="transition-transform group-hover:translate-x-1"
                                            />
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="border-t border-white/10 bg-[#101010] px-6 py-24">
                <div className="mx-auto max-w-5xl text-center">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#d72638]">
                        START YOUR NEXT PROJECT
                    </p>

                    <h2 className="font-display text-5xl font-bold uppercase md:text-7xl">
                        LET&apos;S MAKE
                        <span className="text-[#d72638]"> SOMETHING LOUD.</span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-xl text-zinc-400">
                        Tell us about your project, your influences and
                        what you want to achieve.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-10 inline-flex items-center gap-3 bg-[#d72638] px-8 py-4 text-sm font-bold uppercase tracking-wider transition hover:bg-[#b91f30]"
                    >
                        Start a Conversation
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
