
import type { Metadata } from "next";

import { PageHero } from "@/components/ui/page-hero";
import { BookingForm } from "@/components/booking/booking-form";

export const metadata: Metadata = {
    title: "Book a Recording Session",
    description:
        "Request a recording session at NOCTURNE for metalcore, djent and modern heavy music.",
};

type Props = {
    searchParams: Promise<{
        package?: string | string[];
    }>;
};

export default async function BookingPage({
                                              searchParams,
                                          }: Props) {
    const params = await searchParams;

    const initialPackage =
        typeof params.package === "string"
            ? params.package
            : "";

    return (
        <>
            <PageHero
                eyebrow="Studio Booking"
                title="BOOK YOUR"
                highlight="SESSION."
                description="Choose a recording package and tell us when you'd like to visit the studio."
            />

            <section className="section-padding industrial-grid">
                <div className="container-site max-w-5xl">
                    <div className="metal-panel p-6 sm:p-10">
                        <BookingForm initialPackage={initialPackage} />
                    </div>
                </div>
            </section>
        </>
    );
}
