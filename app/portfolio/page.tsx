
import type { Metadata } from "next";
import Link from "next/link";

import {
    ArrowUpRight,
    AudioLines,
    Headphones,
    Music2,
} from "lucide-react";

import { PageHero } from "@/components/ui/page-hero";
import { BookingCTA } from "@/components/home/booking-cta";

export const metadata: Metadata = {
    title: "Our Work",
    description:
        "Discover the recording, mixing and production portfolio of NOCTURNE.",
};

const categories = [
    {
        title: "Metalcore",
        description:
            "Aggressive guitars, massive breakdowns and dynamic vocal production.",
        icon: Music2,
    },
    {
        title: "Djent",
        description:
            "Extended-range guitar tones, complex rhythms and precision mixing.",
        icon: AudioLines,
    },
    {
        title: "Progressive Metal",
        description:
            "Intricate arrangements, dynamic production and detailed sound design.",
        icon: Headphones,
    },
];

export default function PortfolioPage() {
    return (
        <>
            <PageHero
                eyebrow="Our Work"
                title="THE SOUND"
                highlight="SPEAKS."
                description="Explore the sound of modern heavy music through our recording and production portfolio."
            />

            <section className="section-padding industrial-grid">
                <div className="container-site">
                    <p className="section-eyebrow mb-5">
                        Our Sound
                    </p>

                    <h2 className="section-title mb-12">
                        MADE TO
                        <span className="text-[#d72638]"> HIT HARD.</span>
                    </h2>

                    <div className="grid gap-5 md:grid-cols-3">
                        {categories.map(({ title, description, icon: Icon }) => (
                            <div key={title} className="metal-panel p-8">
                                <Icon
                                    size={38}
                                    strokeWidth={1.5}
                                    className="text-[#d72638]"
                                />

                                <h3 className="font-display mt-9 text-3xl font-bold uppercase">
                                    {title}
                                </h3>

                                <p className="mt-5 text-sm leading-8 text-zinc-400">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="metal-panel mt-12 flex min-h-[350px] flex-col items-center justify-center px-6 py-12 text-center">
                        <AudioLines
                            size={64}
                            strokeWidth={1.3}
                            className="text-[#d72638]"
                        />

                        <h3 className="font-display mt-8 text-4xl font-bold uppercase">
                            RECORDINGS COMING SOON.
                        </h3>

                        <p className="mt-5 max-w-xl text-base leading-8 text-zinc-400">
                            Selected recordings, mixes and productions
                            will appear here once approved audio samples
                            are available.
                        </p>

                        <Link href="/contact" className="btn-secondary mt-9">
                            Discuss Your Project
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            <BookingCTA />
        </>
    );
}
