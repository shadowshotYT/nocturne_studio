
const questions = [
    {
        question: "Can we record a full metalcore EP?",
        answer:
            "Yes. We can discuss a project covering pre-production, tracking, editing, mixing and mastering. The scope and schedule will depend on your requirements.",
    },
    {
        question: "Do you work with seven and eight-string guitars?",
        answer:
            "Extended-range guitar and bass production is a core focus, including DI tracking, tone development and reamping.",
    },
    {
        question: "Can you mix recordings made elsewhere?",
        answer:
            "Yes. Remote mixing can be arranged using properly prepared multitrack files.",
    },
    {
        question: "Can we book individual recording sessions?",
        answer:
            "Yes. The planned booking system will support individual sessions and longer recording packages.",
    },
    {
        question: "Do you offer mastering?",
        answer:
            "Mastering is available as part of the planned service offering, either alongside mixing or as a separate service.",
    },
];

export function FAQ() {
    return (
        <section className="section-padding bg-[#090a0c]">
            <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.3fr]">
                <div>
                    <p className="section-eyebrow mb-5">
                        Questions
                    </p>

                    <h2 className="section-title">
                        NEED TO
                        <br />
                        <span className="text-[#d72638]">
              KNOW MORE?
            </span>
                    </h2>

                    <p className="mt-6 max-w-md leading-8 text-zinc-400">
                        A few answers to common questions about
                        recording and producing modern heavy music.
                    </p>
                </div>

                <div className="space-y-3">
                    {questions.map((item) => (
                        <details
                            key={item.question}
                            className="group border border-white/10 bg-[#141518] p-6"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-lg font-medium uppercase">
                                {item.question}
                                <span className="shrink-0 text-2xl text-[#d72638] group-open:rotate-45">
                  +
                </span>
                            </summary>

                            <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-7 text-zinc-400">
                                {item.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
