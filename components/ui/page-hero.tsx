
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type PageHeroProps = {
    eyebrow: string;
    title: string;
    highlight?: string;
    description: string;
    backgroundImage?: string;
    ctaText?: string;
    ctaHref?: string;
};

export function PageHero({
                             eyebrow,
                             title,
                             highlight,
                             description,
                             backgroundImage,
                             ctaText,
                             ctaHref,
                         }: PageHeroProps) {
    return (
        <section
            className="relative isolate flex min-h-[420px] items-center overflow-hidden border-b border-white/10 bg-[#101114] py-24 sm:min-h-[500px] sm:py-32"
            aria-labelledby="page-hero-heading"
        >
            {/* Optional Background Image */}
            {backgroundImage && (
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-20 bg-cover bg-center"
                    style={{
                        backgroundImage: `url("${backgroundImage}")`,
                    }}
                />
            )}

            {/* Background Overlay */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#090a0c]/95 via-[#090a0c]/85 to-[#090a0c]/40"
            />

            {/* Crimson Ambient Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 top-1/2 -z-10 h-[550px] w-[550px] -translate-y-1/2 rounded-full bg-[#d72638]/10 blur-[130px]"
            />

            {/* Industrial Grid */}
            <div
                aria-hidden="true"
                className="industrial-grid pointer-events-none absolute inset-0 -z-10 opacity-30"
            />

            {/* Main Content */}
            <div className="container-site relative z-10">
                <div className="max-w-5xl">

                    {/* Eyebrow */}
                    <div className="mb-7 flex items-center gap-4">
                        <span className="h-[2px] w-10 bg-[#d72638]" />

                        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[#ff4b58] sm:tracking-[0.4em]">
                            {eyebrow}
                        </p>
                    </div>

                    {/* Heading */}
                    <h1
                        id="page-hero-heading"
                        className="font-display text-[clamp(3.5rem,8vw,7.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.04em]"
                    >
                        {title}

                        {highlight && (
                            <>
                                <br />
                                <span className="text-[#d72638]">
                  {highlight}
                </span>
                            </>
                        )}
                    </h1>

                    {/* Description */}
                    <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
                        {description}
                    </p>

                    {/* Optional CTA */}
                    {ctaText && ctaHref && (
                        <div className="mt-10">
                            <Link
                                href={ctaHref}
                                className="btn-primary"
                            >
                                {ctaText}
                                <ArrowUpRight size={19} />
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Crimson Accent */}
            <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-[#d72638] to-transparent"
            />
        </section>
    );
}
