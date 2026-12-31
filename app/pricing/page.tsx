
import type { Metadata } from "next";
import Link from "next/link";

import { ArrowUpRight, Check } from "lucide-react";

import { PageHero } from "@/components/ui/page-hero";
import { BookingCTA } from "@/components/home/booking-cta";

import {
    recordingPackages,
    formatGBP,
    type PricingPackage,
} from "@/lib/studio-data";


export const metadata: Metadata = {
    title: "Studio Pricing",
    description:
        "Explore recording session packages and production options at NOCTURNE.",
};

const additionalServices = [
    {
        title: "Mixing",
        description:
            "Professional mixing for metalcore, djent and modern heavy music.",
        price: "From £100",
    },
    {
        title: "Mastering",
        description:
            "Final processing and preparation for digital music distribution.",
        price: "Request a Quote",
    },
    {
        title: "Full EP Production",
        description:
            "Pre-production, tracking, editing, mixing and mastering.",
        price: "Custom Quote",
    },
];

export default function PricingPage() {
    return (
        <>
            <PageHero
                eyebrow="Studio Rates"
                title="INVEST IN"
                highlight="YOUR SOUND."
                description="Recording sessions and production packages for artists who take their music seriously."
            />

            <section className="section-padding industrial-grid">
                <div className="container-site">
                    <div className="mb-12">
                        <p className="section-eyebrow mb-5">
                            Recording Sessions
                        </p>

                        <h2 className="section-title">
                            CHOOSE YOUR
                            <span className="text-[#d72638]"> SESSION.</span>
                        </h2>

                        <p className="mt-5 text-sm text-zinc-400">
                            Indicative pricing only. Final rates and
                            inclusions must be confirmed before bookings open.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                        {recordingPackages.map((pkg) => (
                            <div
                                key={pkg.id}
                                className={`relative flex flex-col border p-7 ${
                                    pkg.featured
                                        ? "border-[#d72638] bg-[#1b1215]"
                                        : "border-white/10 bg-[#141518]"
                                }`}
                            >
                                {pkg.featured && (
                                    <div className="absolute -top-3 left-6 bg-[#d72638] px-4 py-1 font-display text-xs uppercase tracking-wider">
                                        Popular Option
                                    </div>
                                )}

                                <p className="font-display text-sm uppercase tracking-widest text-[#d72638]">
                                    {pkg.duration}
                                </p>

                                <h3 className="font-display mt-5 text-2xl font-bold uppercase">
                                    {pkg.name}
                                </h3>

                                <p className="mt-5 font-display text-5xl font-bold">
                                    {formatGBP(pkg.pricePence)}
                                </p>

                                <p className="mt-5 min-h-20 text-sm leading-7 text-zinc-400">
                                    {pkg.description}
                                </p>

                                <div className="mt-6 flex-1 space-y-4 border-t border-white/10 pt-6">
                                    {pkg.features.map((feature) => (
                                        <div key={feature} className="flex items-start gap-3">
                                            <Check
                                                size={17}
                                                className="mt-1 shrink-0 text-[#d72638]"
                                            />

                                            <span className="text-sm text-zinc-300">
                        {feature}
                      </span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href={`/book?package=${pkg.id}`}
                                    className="btn-primary mt-9 w-full"
                                >
                                    Select Package
                                    <ArrowUpRight size={17} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section-padding bg-[#101114]">
                <div className="container-site">
                    <p className="section-eyebrow mb-5">
                        Additional Services
                    </p>

                    <h2 className="section-title mb-12">
                        MORE THAN
                        <span className="text-[#d72638]"> TRACKING.</span>
                    </h2>

                    <div className="grid gap-5 md:grid-cols-3">
                        {additionalServices.map((service) => (
                            <div key={service.title} className="metal-panel p-8">
                                <h3 className="font-display text-3xl font-bold uppercase">
                                    {service.title}
                                </h3>

                                <p className="mt-5 min-h-24 text-sm leading-8 text-zinc-400">
                                    {service.description}
                                </p>

                                <p className="font-display mt-5 text-xl text-[#d72638]">
                                    {service.price}
                                </p>

                                <Link
                                    href="/contact"
                                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider hover:text-[#d72638]"
                                >
                                    Enquire
                                    <ArrowUpRight size={18} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <BookingCTA />
        </>
    );
}
