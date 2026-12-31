
import Image from "next/image";
import Link from "next/link";

import {
    ArrowUpRight,
    AudioWaveform,
    Drum,
    Guitar,
    Mic2,
    SlidersHorizontal,
} from "lucide-react";

const features = [
    {
        label: "Recording",
        icon: Mic2,
    },
    {
        label: "Guitar Tracking",
        icon: Guitar,
    },
    {
        label: "Drum Production",
        icon: Drum,
    },
    {
        label: "Mixing & Mastering",
        icon: SlidersHorizontal,
    },
];

export function Hero() {
    return (
        <section
            className="relative isolate flex min-h-[760px] items-center overflow-hidden bg-[#090a0c] lg:min-h-[850px]"
            aria-labelledby="hero-heading"
        >
            {/* Background Image */}
            <div className="absolute inset-0 -z-20">
                <Image
                    src="/img/hero.png"
                    alt="NOCTURNE recording studio featuring a mixing console, drum kit and extended-range guitars"
                    fill
                    priority
                    quality={90}
                    sizes="100vw"
                    className="object-cover object-[60%_center] lg:object-center"
                />
            </div>

            {/* Dark gradient for text readability */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#090a0c]/95 via-[#090a0c]/75 to-[#090a0c]/15"
            />

            {/* Bottom and top gradient */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#090a0c] via-transparent to-[#090a0c]/30"
            />

            {/* Red ambient glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-[#d72638]/10 blur-[130px]"
            />

            {/* Main Hero Content */}
            <div className="container-site relative z-10 py-24 sm:py-32">
                <div className="max-w-[850px]">

                    {/* Eyebrow */}
                    <div className="mb-8 flex items-center gap-4">
                        <span className="h-[2px] w-10 bg-[#d72638]" />

                        <span className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-zinc-200 sm:tracking-[0.4em]">
              Record. Mix. Master. Create.
            </span>
                    </div>

                    {/* Main Headline */}
                    <h1
                        id="hero-heading"
                        className="font-display text-[clamp(3.8rem,9vw,8.5rem)] font-bold uppercase leading-[0.96] tracking-[-0.045em]"
                    >
                        Heavy Sounds.
                        <br />

                        <span className="text-[#d72638]">
              Serious Results.
            </span>
                    </h1>

                    {/* Main Description */}
                    <p className="mt-8 max-w-[620px] text-base leading-8 text-zinc-200 sm:text-lg">
                        A professional recording and production studio
                        built for metalcore, djent, progressive metal
                        and modern heavy music.
                    </p>

                    {/* Supporting Description */}
                    <p className="mt-3 max-w-[600px] text-sm leading-7 text-zinc-400 sm:text-base">
                        Crushing guitars. Powerful drums. Aggressive
                        vocals. Precision-engineered mixes.
                    </p>

                    {/* Call to Action Buttons */}
                    <div className="mt-10 flex flex-wrap items-center gap-4">
                        <Link
                            href="/book"
                            className="btn-primary"
                        >
                            Book a Session
                            <ArrowUpRight size={19} />
                        </Link>

                        <Link
                            href="/studio"
                            className="btn-secondary"
                        >
                            Explore the Studio
                            <ArrowUpRight size={19} />
                        </Link>
                    </div>

                    {/* Service Highlights */}
                    <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-6 border-t border-white/20 pt-8">
                        {features.map(({ label, icon: Icon }) => (
                            <div
                                key={label}
                                className="flex items-center gap-3"
                            >
                                <Icon
                                    size={21}
                                    strokeWidth={1.8}
                                    className="text-[#d72638]"
                                    aria-hidden="true"
                                />

                                <span className="font-display text-xs font-medium uppercase tracking-[0.14em] text-zinc-200">
                  {label}
                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Decorative Audio Waveform */}
            <AudioWaveform
                aria-hidden="true"
                size={80}
                strokeWidth={1}
                className="pointer-events-none absolute bottom-10 right-10 hidden text-[#d72638]/40 xl:block"
            />

            {/* Bottom Crimson Accent */}
            <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#d72638] via-[#d72638]/30 to-transparent"
            />
        </section>
    );
}
