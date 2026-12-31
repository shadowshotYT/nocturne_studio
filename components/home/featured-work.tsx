
import Link from "next/link";
import { ArrowUpRight, AudioLines } from "lucide-react";

export function FeaturedWork() {
    return (
        <section className="section-padding bg-[#101114]">
            <div className="container-site">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <p className="section-eyebrow mb-5">
                            The Sound
                        </p>

                        <h2 className="section-title">
                            HEAR THE
                            <br />
                            <span className="text-[#d72638]">
                DIFFERENCE.
              </span>
                        </h2>
                    </div>

                    <Link
                        href="/portfolio"
                        className="flex items-center gap-2 font-display uppercase tracking-wider text-[#d72638]"
                    >
                        Explore Our Work
                        <ArrowUpRight size={19} />
                    </Link>
                </div>

                <div className="metal-panel mt-12 flex min-h-[320px] flex-col items-center justify-center px-6 text-center">
                    <AudioLines
                        size={52}
                        strokeWidth={1.4}
                        className="text-[#d72638]"
                    />

                    <h3 className="font-display mt-7 text-3xl font-bold uppercase">
                        THE PROOF IS IN THE SOUND.
                    </h3>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">
                        Our portfolio will feature selected recordings,
                        productions and mixes, with permission from the
                        artists involved.
                    </p>
                </div>
            </div>
        </section>
    );
}
