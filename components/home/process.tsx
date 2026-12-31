
const steps = [
    {
        number: "01",
        title: "PLAN",
        description:
            "Discuss your sound, influences, project goals and recording requirements.",
    },
    {
        number: "02",
        title: "RECORD",
        description:
            "Capture performances with focused tracking sessions and professional equipment.",
    },
    {
        number: "03",
        title: "PRODUCE",
        description:
            "Refine arrangements, tighten performances and develop the final production.",
    },
    {
        number: "04",
        title: "RELEASE",
        description:
            "Finish with professional mixing and mastering ready for distribution.",
    },
];

export function Process() {
    return (
        <section className="section-padding industrial-grid border-y border-white/10">
            <div className="container-site">
                <div className="mb-14">
                    <p className="section-eyebrow mb-5">
                        The Process
                    </p>

                    <h2 className="section-title">
                        FROM FIRST RIFF
                        <br />
                        <span className="text-[#d72638]">
              TO FINAL MASTER.
            </span>
                    </h2>
                </div>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step) => (
                        <div
                            key={step.number}
                            className="relative border-t-2 border-[#d72638] bg-[#141518] p-8"
                        >
              <span className="font-display text-6xl font-bold text-white/10">
                {step.number}
              </span>

                            <h3 className="font-display mt-8 text-3xl font-bold">
                                {step.title}
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-zinc-400">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
