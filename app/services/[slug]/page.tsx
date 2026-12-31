
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    ChevronRight,
} from "lucide-react";

import {
    getStudioService,
    studioServices,
} from "@/lib/services";

type ServicePageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export function generateStaticParams() {
    return studioServices.map((service) => ({
        slug: service.slug,
    }));
}

export async function generateMetadata({
                                           params,
                                       }: ServicePageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = getStudioService(slug);

    if (!service) {
        return {
            title: "Service Not Found | NOCTURNE",
        };
    }

    return {
        title: `${service.title} | NOCTURNE`,
        description: service.seoDescription,
    };
}

export default async function ServiceDetailPage({
                                                    params,
                                                }: ServicePageProps) {
    const { slug } = await params;
    const service = getStudioService(slug);

    if (!service) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#080808] text-white">
            <section className="relative overflow-hidden border-b border-white/10 px-6 pb-20 pt-32 md:pb-28 md:pt-44">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(215,38,56,0.16),transparent_55%)]" />

                <div className="relative mx-auto max-w-7xl">
                    <nav
                        aria-label="Breadcrumb"
                        className="mb-10 flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-zinc-500"
                    >
                        <Link href="/" className="hover:text-white">
                            Home
                        </Link>

                        <ChevronRight size={13} />

                        <Link href="/services" className="hover:text-white">
                            Services
                        </Link>

                        <ChevronRight size={13} />

                        <span className="text-[#d72638]">
              {service.title}
            </span>
                    </nav>

                    <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#d72638]">
                        {service.eyebrow}
                    </p>

                    <h1 className="max-w-5xl font-display text-5xl font-bold uppercase leading-[0.95] md:text-8xl">
                        {service.title}
                        <span className="text-[#d72638]">.</span>
                    </h1>

                    <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400">
                        {service.description}
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link
                            href="/book"
                            className="inline-flex items-center gap-3 bg-[#d72638] px-7 py-4 text-sm font-bold uppercase tracking-wider transition hover:bg-[#b91f30]"
                        >
                            Book a Session
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-3 border border-white/20 px-7 py-4 text-sm font-bold uppercase tracking-wider transition hover:border-[#d72638]"
                        >
                            Request a Quote
                        </Link>
                    </div>
                </div>
            </section>

            <section className="px-6 py-24 md:py-32">
                <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
                    <div>
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#d72638]">
                            THE SERVICE
                        </p>

                        <h2 className="font-display text-4xl font-bold uppercase md:text-5xl">
                            BUILT AROUND
                            <br />
                            YOUR MUSIC.
                        </h2>

                        <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-400">
                            {service.introduction}
                        </p>
                    </div>

                    <div className="border border-white/10 bg-[#111111] p-8 md:p-10">
                        <h3 className="mb-8 font-display text-2xl font-bold uppercase">
                            WHAT&apos;S INCLUDED
                        </h3>

                        <div className="grid gap-5 sm:grid-cols-2">
                            {service.highlights.map((highlight) => (
                                <div
                                    key={highlight}
                                    className="flex items-start gap-3"
                                >
                                    <Check
                                        size={18}
                                        className="mt-0.5 shrink-0 text-[#d72638]"
                                    />

                                    <span className="text-sm text-zinc-300">
                    {highlight}
                  </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y border-white/10 bg-[#101010] px-6 py-24 md:py-32">
                <div className="mx-auto max-w-7xl">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#d72638]">
                        THE WORKFLOW
                    </p>

                    <h2 className="mb-14 font-display text-4xl font-bold uppercase md:text-6xl">
                        OUR <span className="text-[#d72638]">PROCESS.</span>
                    </h2>

                    <div className="grid gap-5 md:grid-cols-3">
                        {service.process.map((step, index) => (
                            <div
                                key={step.title}
                                className="border border-white/10 bg-[#080808] p-8"
                            >
                <span className="font-display text-5xl font-bold text-[#d72638]">
                  0{index + 1}
                </span>

                                <h3 className="mt-8 font-display text-2xl font-bold uppercase">
                                    {step.title}
                                </h3>

                                <p className="mt-4 leading-relaxed text-zinc-400">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-24">
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
                    <div>
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#d72638]">
                            FINAL DELIVERY
                        </p>

                        <h2 className="font-display text-4xl font-bold uppercase">
                            PROJECT DELIVERABLES
                        </h2>
                    </div>

                    <div className="space-y-5">
                        {service.deliverables.map((item) => (
                            <div
                                key={item}
                                className="flex items-start gap-4 border-b border-white/10 pb-5"
                            >
                                <Check
                                    size={19}
                                    className="mt-0.5 shrink-0 text-[#d72638]"
                                />

                                <p className="text-zinc-300">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="border-t border-white/10 bg-[#111111] px-6 py-24">
                <div className="mx-auto max-w-5xl text-center">
                    <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#d72638]">
                        READY TO BEGIN?
                    </p>

                    <h2 className="font-display text-5xl font-bold uppercase md:text-7xl">
                        YOUR NEXT RECORD
                        <span className="text-[#d72638]"> STARTS HERE.</span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-xl leading-relaxed text-zinc-400">
                        Whether you are recording your first single or
                        preparing a full release, get in touch to discuss
                        your project.
                    </p>

                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                        <Link
                            href="/book"
                            className="inline-flex items-center gap-3 bg-[#d72638] px-8 py-4 text-sm font-bold uppercase tracking-wider transition hover:bg-[#b91f30]"
                        >
                            Book Now
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            href="/services"
                            className="inline-flex items-center gap-3 border border-white/20 px-8 py-4 text-sm font-bold uppercase tracking-wider transition hover:border-[#d72638]"
                        >
                            <ArrowLeft size={18} />
                            All Services
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
