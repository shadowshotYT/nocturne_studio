
import type { Metadata } from "next";
import Link from "next/link";

import {
    ArrowUpRight,
    AudioWaveform,
    Guitar,
    SlidersHorizontal,
} from "lucide-react";

import { PageHero } from "@/components/ui/page-hero";
import { BookingCTA } from "@/components/home/booking-cta";

export const metadata: Metadata = {
    title: "Djent Recording & Production",
    description:
        "Precision recording and production for djent, extended-range guitars and progressive metal.",
};

const specialties = [
    {
        title: "EXTENDED-RANGE TRACKING",
        description:
            "Seven and eight-string guitar recording, DI capture and detailed performance editing.",
        icon: Guitar,
    },
    {
        title: "RHYTHMIC PRECISION",
        description:
            "Detailed editing and production for complex rhythms, polyrhythms and syncopated arrangements.",
        icon: AudioWaveform,
    },
    {
        title: "CONTROLLED LOW-END",
        description:
            "Defined bass, focused guitar tones and mixes designed to retain clarity in low tunings.",
        icon: SlidersHorizontal,
    },
];

export default function DjentProductionPage() {
    return (
        <>
            <PageHero
                eyebrow="Djent & Progressive Metal"
                title="PRECISION"
                highlight="MEETS POWER."
                description="Tight rhythms. Extended-range guitars. Defined low-end. Production built for modern progressive heavy music."
            />

            <section className="section-padding industrial-grid">
                <div className="container-site">
                    <div className="max-w-3xl">
                        <p className="section-eyebrow mb-5">
                            The Sound
                        </p>

                        <h2 className="section-title">
                            EVERY NOTE
                            <br />
                            <span className="text-[#d72638]">
                MATTERS.
              </span>
                        </h2>

                        <p className="mt-8 text-lg leading-9 text-zinc-400">
                            Djent and progressive metal demand exceptional
                            rhythmic accuracy, defined low-frequency
                            response and careful arrangement. Our
                            production workflow is built around those
                            requirements.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-5 lg:grid-cols-3">
                        {specialties.map(({ title, description, icon: Icon }) => (
                            <div key={title} className="metal-panel p-8">
                                <Icon
                                    size={38}
                                    strokeWidth={1.5}
                                    className="text-[#d72638]"
                                />

                                <h3 className="font-display mt-10 text-2xl font-bold">
                                    {title}
                                </h3>

                                <p className="mt-5 text-sm leading-8 text-zinc-400">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12">
                        <Link href="/book" className="btn-primary">
                            Start Your Project
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            <BookingCTA />
        </>
    );
}
