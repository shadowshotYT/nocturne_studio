
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import {
    ArrowUpRight,
    Drum,
    Guitar,
    Mic2,
    SlidersHorizontal,
} from "lucide-react";

import { PageHero } from "@/components/ui/page-hero";
import { Process } from "@/components/home/process";
import { BookingCTA } from "@/components/home/booking-cta";

export const metadata: Metadata = {
    title: "Metalcore Recording & Production",
    description:
        "Metalcore recording, guitar tracking, drum production, vocal recording, mixing and mastering at NOCTURNE.",
};

const capabilities = [
    {
        title: "CRUSHING GUITARS",
        description:
            "Tight rhythm tracking, extended-range guitars, DI recording and reamping.",
        icon: Guitar,
    },
    {
        title: "EXPLOSIVE DRUMS",
        description:
            "Powerful drum production, precise editing and sample reinforcement.",
        icon: Drum,
    },
    {
        title: "AGGRESSIVE VOCALS",
        description:
            "Recording and production for screams, growls, cleans and layered vocals.",
        icon: Mic2,
    },
    {
        title: "MASSIVE MIXES",
        description:
            "Controlled low-end, punchy drums and clarity across dense arrangements.",
        icon: SlidersHorizontal,
    },
];

export default function MetalcoreRecordingPage() {
    return (
        <>
            <PageHero
                eyebrow="Metalcore Recording"
                title="MAKE IT"
                highlight="HIT HARDER."
                description="Modern metalcore production focused on impact, clarity and precision."
            />

            <section className="section-padding">
                <div className="container-site grid items-center gap-12 lg:grid-cols-2">
                    <div className="relative min-h-[450px] overflow-hidden border border-white/10">
                        <Image
                            src="/img/hero.png"
                            alt="Modern recording studio with red lighting and professional recording equipment"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    <div>
                        <p className="section-eyebrow mb-5">
                            Modern Heavy Production
                        </p>

                        <h2 className="section-title">
                            EVERY RIFF.
                            <br />
                            <span className="text-[#d72638]">
                EVERY BREAKDOWN.
              </span>
                        </h2>

                        <p className="mt-7 leading-8 text-zinc-400">
                            Metalcore combines aggressive performances,
                            intricate guitar arrangements, powerful drums
                            and dynamic vocals. Our recording approach is
                            designed around the technical and creative
                            demands of the genre.
                        </p>

                        <Link
                            href="/book"
                            className="btn-primary mt-9"
                        >
                            Book Recording Time
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="section-padding industrial-grid">
                <div className="container-site">
                    <p className="section-eyebrow mb-5">
                        Capabilities
                    </p>

                    <h2 className="section-title mb-12">
                        NO WEAK
                        <span className="text-[#d72638]"> LINKS.</span>
                    </h2>

                    <div className="grid gap-5 md:grid-cols-2">
                        {capabilities.map(({ title, description, icon: Icon }) => (
                            <div key={title} className="metal-panel p-8">
                                <Icon size={34} className="text-[#d72638]" />

                                <h3 className="font-display mt-7 text-2xl font-bold">
                                    {title}
                                </h3>

                                <p className="mt-4 leading-7 text-zinc-400">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Process />
            <BookingCTA />
        </>
    );
}
