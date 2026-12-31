
import Link from "next/link";

import {
    ArrowUpRight,
    AudioWaveform,
} from "lucide-react";

export function BookingCTA() {
    return (
        <section className="relative overflow-hidden border-y border-[#d72638]/30 bg-[#160b0e] py-24 sm:py-32">

            {/* Background Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(215,38,56,0.18),transparent_70%)]"
            />

            {/* Industrial Grid */}
            <div
                aria-hidden="true"
                className="industrial-grid pointer-events-none absolute inset-0 opacity-30"
            />

            {/* Decorative Waveform */}
            <AudioWaveform
                aria-hidden="true"
                size={160}
                strokeWidth={0.7}
                className="pointer-events-none absolute -right-8 top-8 hidden text-[#d72638]/20 lg:block"
            />

            <div className="container-site relative z-10 text-center">

                {/* Eyebrow */}
                <div className="mb-6 flex items-center justify-center gap-4">
                    <span className="h-[2px] w-8 bg-[#d72638]" />

                    <p className="section-eyebrow">
                        Ready To Make Some Noise?
                    </p>

                    <span className="h-[2px] w-8 bg-[#d72638]" />
                </div>

                {/* Main Headline */}
                <h2 className="font-display text-[clamp(4rem,10vw,9rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em]">
                    MAKE IT
                    <span className="text-[#d72638]">
            {" "}HEAVY.
          </span>
                </h2>

                {/* Description */}
                <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
                    Your next record starts here. Whether you're
                    tracking crushing guitars, recording aggressive
                    vocals or producing a complete EP, bring your
                    sound to life.
                </p>

                {/* Booking Button */}
                <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
                    <Link
                        href="/book"
                        className="btn-primary"
                    >
                        Book Your Session
                        <ArrowUpRight size={20} />
                    </Link>

                    <Link
                        href="/contact"
                        className="btn-secondary"
                    >
                        Discuss Your Project
                        <ArrowUpRight size={20} />
                    </Link>
                </div>

                {/* Bottom Tagline */}
                <p className="font-display mt-12 text-xs font-medium uppercase tracking-[0.35em] text-zinc-500">
                    NOCTURNE RECORDING STUDIOS
                    <span className="mx-3 text-[#d72638]">/</span>
                    BUILT FOR HEAVY
                </p>
            </div>

            {/* Bottom Accent */}
            <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#d72638] to-transparent"
            />
        </section>
    );
}
