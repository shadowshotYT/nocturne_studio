
import Image from "next/image";
import Link from "next/link";

import {
    ArrowUpRight,
    Check,
} from "lucide-react";

const studioFeatures = [
    "Metalcore, djent and progressive metal production",
    "Extended-range guitar and bass recording",
    "Professional drum tracking and editing",
    "Clean and aggressive vocal production",
    "Precision mixing and mastering",
];

export function StudioFeature() {
    return (
        <section
            id="studio"
            className="section-padding relative overflow-hidden bg-[#121316]"
        >
            {/* Ambient Background Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#d72638]/5 blur-[130px]"
            />

            <div className="container-site relative z-10 grid items-center gap-16 lg:grid-cols-2">

                {/* Studio Image */}
                <div className="relative">
                    <div className="relative min-h-[450px] overflow-hidden border border-white/10 bg-[#090a0c] sm:min-h-[550px]">

                        <Image
                            src="/img/hero.png"
                            alt="NOCTURNE recording studio with professional mixing console, drum kit and extended-range guitars"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            quality={85}
                            className="object-cover object-center transition-transform duration-700 hover:scale-105"
                        />

                        {/* Image Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                        {/* Image Corner Accent */}
                        <div className="absolute left-0 top-0 h-24 w-1 bg-[#d72638]" />
                    </div>

                    {/* Floating Branding Panel */}
                    <div className="absolute -bottom-5 right-3 border-l-4 border-[#d72638] bg-[#090a0c] px-8 py-6 shadow-2xl sm:right-[-20px]">
                        <p className="font-display text-3xl font-bold uppercase leading-tight">
                            BUILT FOR
                            <br />
                            <span className="text-[#d72638]">
                HEAVY.
              </span>
                        </p>
                    </div>
                </div>

                {/* Studio Content */}
                <div>
                    <p className="section-eyebrow mb-5">
                        The Studio
                    </p>

                    <h2 className="section-title">
                        YOUR VISION.
                        <br />
                        <span className="text-[#d72638]">
              OUR OBSESSION.
            </span>
                    </h2>

                    <p className="mt-8 text-base leading-8 text-zinc-400">
                        Heavy music demands clarity, power and precision.
                        Whether you're tracking a complete EP, recording
                        vocals or refining a mix, we focus on delivering
                        the sound your music deserves.
                    </p>

                    <p className="mt-5 text-base leading-8 text-zinc-400">
                        From tight, low-tuned rhythm guitars to massive
                        drums and aggressive vocal production, every
                        detail is approached with the intensity and
                        attention that modern heavy music requires.
                    </p>

                    {/* Feature List */}
                    <div className="mt-9 space-y-5">
                        {studioFeatures.map((feature) => (
                            <div
                                key={feature}
                                className="flex items-center gap-4"
                            >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#d72638]/30 bg-[#d72638]/10 text-[#d72638]">
                  <Check size={17} strokeWidth={2.5} />
                </span>

                                <span className="text-sm font-medium text-zinc-300">
                  {feature}
                </span>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <Link
                        href="/studio"
                        className="btn-primary mt-11"
                    >
                        Explore the Studio
                        <ArrowUpRight size={19} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
