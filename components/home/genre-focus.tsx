
import Link from "next/link";
import { ArrowUpRight, Guitar, AudioWaveform, Zap } from "lucide-react";

const genres = [
    {
        number: "01",
        title: "METALCORE",
        description:
            "Aggressive rhythm guitars, explosive breakdowns, powerful drums and vocals that cut through the mix.",
        href: "/metalcore-recording",
        icon: Zap,
    },
    {
        number: "02",
        title: "DJENT",
        description:
            "Precision-engineered extended-range guitars, tight low-end and complex rhythmic arrangements.",
        href: "/djent-production",
        icon: Guitar,
    },
    {
        number: "03",
        title: "PROGRESSIVE METAL",
        description:
            "Detailed production for intricate arrangements, dynamic compositions and technically demanding performances.",
        href: "/services",
        icon: AudioWaveform,
    },
];

export function GenreFocus() {
    return (
        <section className="section-padding bg-[#090a0c]">
            <div className="container-site">
                <div className="mb-14">
                    <p className="section-eyebrow mb-5">
                        Our Specialisation
                    </p>

                    <h2 className="section-title">
                        NOT JUST LOUD.
                        <br />
                        <span className="text-[#d72638]">
              BUILT DIFFERENT.
            </span>
                    </h2>

                    <p className="mt-6 max-w-2xl leading-8 text-zinc-400">
                        Modern heavy music requires precision, creativity
                        and an understanding of the genre. Every riff,
                        breakdown and transition deserves attention.
                    </p>
                </div>

                <div className="grid gap-5 lg:grid-cols-3">
                    {genres.map((genre) => {
                        const Icon = genre.icon;

                        return (
                            <Link
                                key={genre.number}
                                href={genre.href}
                                className="metal-panel group relative flex min-h-[350px] flex-col p-8 transition duration-300 hover:-translate-y-1 hover:border-[#d72638]"
                            >
                                <div className="flex items-start justify-between">
                                    <Icon
                                        size={38}
                                        strokeWidth={1.5}
                                        className="text-[#d72638]"
                                    />

                                    <span className="font-display text-sm text-zinc-600">
                    / {genre.number}
                  </span>
                                </div>

                                <div className="mt-auto">
                                    <h3 className="font-display text-4xl font-bold uppercase">
                                        {genre.title}
                                    </h3>

                                    <p className="mt-5 text-sm leading-7 text-zinc-400">
                                        {genre.description}
                                    </p>

                                    <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="font-display text-xs uppercase tracking-widest">
                      Explore
                    </span>

                                        <ArrowUpRight
                                            size={21}
                                            className="text-[#d72638] transition group-hover:translate-x-1 group-hover:-translate-y-1"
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
