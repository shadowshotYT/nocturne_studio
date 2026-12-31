
import type { Metadata } from "next";

import { Mail, MessageSquare, Music2 } from "lucide-react";

import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Contact NOCTURNE about recording sessions, mixing, mastering and metal production.",
};

export default function ContactPage() {
    return (
        <>
            <PageHero
                eyebrow="Contact"
                title="LET'S MAKE"
                highlight="SOME NOISE."
                description="Tell us about your music, your goals and the sound you're looking to achieve."
            />

            <section className="section-padding industrial-grid">
                <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.4fr]">
                    <div>
                        <p className="section-eyebrow mb-5">
                            Get In Touch
                        </p>

                        <h2 className="section-title">
                            YOUR NEXT
                            <br />
                            <span className="text-[#d72638]">
                RECORD STARTS HERE.
              </span>
                        </h2>

                        <p className="mt-7 max-w-md leading-8 text-zinc-400">
                            Whether you're recording a single, tracking
                            an EP or looking for a powerful modern metal
                            mix, we'd love to hear about your project.
                        </p>

                        <div className="mt-10 space-y-7">
                            <div className="flex items-start gap-4">
                                <Mail className="mt-1 shrink-0 text-[#d72638]" />

                                <div>
                                    <h3 className="font-display text-lg uppercase">
                                        Email
                                    </h3>
                                    <p className="mt-2 text-sm text-zinc-400">
                                        hello@example.com
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <MessageSquare className="mt-1 shrink-0 text-[#d72638]" />

                                <div>
                                    <h3 className="font-display text-lg uppercase">
                                        Project Enquiries
                                    </h3>
                                    <p className="mt-2 text-sm text-zinc-400">
                                        Recording, mixing, mastering and
                                        full production enquiries.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Music2 className="mt-1 shrink-0 text-[#d72638]" />

                                <div>
                                    <h3 className="font-display text-lg uppercase">
                                        Our Specialisation
                                    </h3>
                                    <p className="mt-2 text-sm text-zinc-400">
                                        Metalcore, djent, progressive metal
                                        and modern heavy music.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="metal-panel p-7 sm:p-10">
                        <h2 className="font-display mb-3 text-3xl font-bold uppercase">
                            SEND AN ENQUIRY
                        </h2>

                        <p className="mb-9 text-sm leading-7 text-zinc-400">
                            Share the details of your project and
                            what you're looking to achieve.
                        </p>

                        <ContactForm />
                    </div>
                </div>
            </section>
        </>
    );
}
