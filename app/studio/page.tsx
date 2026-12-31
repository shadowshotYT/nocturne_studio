
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
    ArrowUpRight,
    AudioLines,
    Drum,
    Guitar,
    Headphones,
    Mic2,
    SlidersHorizontal,
} from "lucide-react";

import { PageHero } from "@/components/ui/page-hero";
import { BookingCTA } from "@/components/home/booking-cta";

export const metadata: Metadata = {
    title: "The Studio",
    description:
        "Explore NOCTURNE, a recording studio concept built for metalcore, djent and progressive metal production.",
};

const capabilities = [
    {
        icon: Guitar,
        title: "Guitar & Bass",
        description:
            "Extended-range tracking, DI recording, reamping and tone development.",
    },
    {
        icon: Drum,
        title: "Drum Production",
        description:
            "Multitrack recording, editing and modern drum production workflows.",
    },
    {
        icon: Mic2,
        title: "Vocal Recording",
        description:
            "Clean vocals, screams, growls and layered vocal production.",
    },
    {
        icon: SlidersHorizontal,
        title: "Mixing & Mastering",
        description:
            "Detailed mixing, low-end control and release-ready masters.",
    },
    {
        icon: Headphones,
        title: "Monitoring",
        description:
            "Critical listening and detailed production decisions.",
    },
    {
        icon: AudioLines,
        title: "Full Production",
        description:
            "Pre-production, arrangement, tracking, editing and final delivery.",
    },
];

export default function StudioPage() {
    return (
        <>
            <PageHero
                eyebrow="The Studio"
                title="WHERE HEAVY"
                highlight="COMES ALIVE."
                description="A creative recording environment designed around the demands of modern metal production."
                backgroundImage="/img/hero.png"
                ctaText="Book Studio Time"
                ctaHref="/book"
            />

            {/* Studio Introduction */}
            <section className="section-padding bg-[#090a0c]">
                <div className="container-site grid items-center gap-14 lg:grid-cols-2">
                    <div>
                        <p className="section-eyebrow mb-5">
                            The Environment
                        </p>

                        <h2 className="section-title">
                            CREATE WITHOUT
                            <br />
                            <span className="text-[#d72638]">
                COMPROMISE.
              </span>
                        </h2>

                        <p className="mt-8 text-base leading-8 text-zinc-400">
                            NOCTURNE is designed around the creative and
                            technical requirements of metalcore, djent,
                            progressive metal and modern heavy music.
                        </p>

                        <p className="mt-5 text-base leading-8 text-zinc-400">
                            From low-tuned extended-range guitars to
                            intricate drum arrangements and aggressive
                            vocal performances, the goal is simple:
                            capture the energy of your music while
                            retaining the clarity and precision it needs.
                        </p>

                        <Link href="/contact" className="btn-primary mt-10">
                            Discuss Your Project
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>

                    <div className="relative min-h-[450px] overflow-hidden border border-white/10">
                        <Image
                            src="/img/hero.png"
                            alt="Modern heavy music recording studio"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                </div>
            </section>

            {/* Capabilities */}
            <section className="section-padding industrial-grid bg-[#111215]">
                <div className="container-site">
                    <p className="section-eyebrow mb-5">
                        Production Capabilities
                    </p>

                    <h2 className="section-title mb-12">
                        BUILT FOR
                        <span className="text-[#d72638]"> PRECISION.</span>
                    </h2>

                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {capabilities.map(({ icon: Icon, title, description }) => (
                            <div key={title} className="metal-panel p-8">
                                <Icon
                                    size={35}
                                    strokeWidth={1.5}
                                    className="text-[#d72638]"
                                />

                                <h3 className="font-display mt-8 text-2xl font-bold uppercase">
                                    {title}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-zinc-400">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Production Philosophy */}
            <section className="section-padding bg-[#090a0c]">
                <div className="container-site max-w-5xl text-center">
                    <p className="section-eyebrow mb-6">
                        Our Approach
                    </p>

                    <h2 className="section-title">
                        EVERY DETAIL.
                        <br />
                        <span className="text-[#d72638]">
              EVERY DECIBEL.
            </span>
                    </h2>

                    <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-zinc-400">
                        Modern heavy music is about more than volume.
                        It requires definition, dynamics, impact and
                        precision. Our production philosophy focuses
                        on preserving the character of the performance
                        while delivering a powerful final result.
                    </p>
                </div>
            </section>

            <BookingCTA />
        </>
    );
}
