
import Link from "next/link";

import {
    ArrowUpRight,
    Drum,
    Guitar,
    Mic2,
    SlidersHorizontal,
    AudioLines,
    Headphones,
} from "lucide-react";

const services = [
    {
        number: "01",
        title: "Recording Sessions",
        description:
            "Professional recording for heavy vocals, guitars, bass and full-band performances.",
        icon: Mic2,
        href: "/services/recording",
        category: "TRACKING",
    },
    {
        number: "02",
        title: "Mixing & Mastering",
        description:
            "Crushing guitars, explosive drums, tight low-end and powerful, release-ready mixes.",
        icon: SlidersHorizontal,
        href: "/services/mixing-mastering",
        category: "FINISHING",
    },
    {
        number: "03",
        title: "Guitar & Bass Production",
        description:
            "Extended-range guitar tracking, DI recording, reamping and precision tone shaping.",
        icon: Guitar,
        href: "/services/guitar-production",
        category: "TONE",
    },
    {
        number: "04",
        title: "Drum Recording",
        description:
            "Powerful acoustic drum tracking, editing, sample reinforcement and modern drum production.",
        icon: Drum,
        href: "/services/drum-recording",
        category: "RHYTHM",
    },
    {
        number: "05",
        title: "Full Music Production",
        description:
            "Take your ideas from initial riffs and demos to complete, professionally produced records.",
        icon: AudioLines,
        href: "/services/production",
        category: "CREATE",
    },
    {
        number: "06",
        title: "Editing & Reamping",
        description:
            "Precision timing edits, vocal alignment, guitar reamping and detailed production refinement.",
        icon: Headphones,
        href: "/services/editing-reamping",
        category: "PRECISION",
    },
];

export function Services() {
    return (
        <section
            id="services"
            className="section-padding industrial-grid relative bg-[#090a0c]"
        >
            <div className="container-site">

                {/* Section Heading */}
                <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

                    <div className="max-w-3xl">
                        <p className="section-eyebrow mb-5">
                            What We Do
                        </p>

                        <h2 className="section-title">
                            ENGINEERED
                            <br />
                            <span className="text-[#d72638]">
                FOR IMPACT.
              </span>
                        </h2>

                        <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-400">
                            From the attack of a kick drum to the definition
                            of an eight-string guitar, every detail matters.
                            Our production approach is built around the
                            demands of modern heavy music.
                        </p>
                    </div>

                    <Link
                        href="/services"
                        className="font-display inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-[#d72638] transition hover:text-white"
                    >
                        View All Services
                        <ArrowUpRight size={19} />
                    </Link>
                </div>

                {/* Services Grid */}
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <Link
                                key={service.number}
                                href={service.href}
                                className="metal-panel group relative flex min-h-[340px] flex-col overflow-hidden p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#d72638]"
                            >
                                {/* Hover Background */}
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#d72638]/0 to-[#d72638]/0 transition duration-300 group-hover:from-[#d72638]/10" />

                                {/* Icon and Number */}
                                <div className="relative flex items-start justify-between">
                                    <div className="flex h-16 w-16 items-center justify-center border border-[#d72638]/30 bg-[#d72638]/10">
                                        <Icon
                                            size={31}
                                            strokeWidth={1.5}
                                            className="text-[#d72638]"
                                        />
                                    </div>

                                    <span className="font-display text-sm tracking-widest text-zinc-600">
                    / {service.number}
                  </span>
                                </div>

                                {/* Service Information */}
                                <div className="relative mt-auto pt-12">
                                    <p className="font-display mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#d72638]">
                                        {service.category}
                                    </p>

                                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide">
                                        {service.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-zinc-400">
                                        {service.description}
                                    </p>

                                    {/* Bottom Link */}
                                    <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="font-display text-xs font-semibold uppercase tracking-widest text-zinc-300">
                      Explore Service
                    </span>

                                        <ArrowUpRight
                                            size={20}
                                            className="text-[#d72638] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                        />
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
