
export type StudioService = {
    slug: string;
    title: string;
    eyebrow: string;
    description: string;
    introduction: string;
    highlights: string[];
    process: {
        title: string;
        description: string;
    }[];
    deliverables: string[];
    seoDescription: string;
};

export const studioServices: StudioService[] = [
    {
        slug: "recording",
        title: "Recording Sessions",
        eyebrow: "CAPTURE YOUR SOUND",
        description:
            "Professional recording sessions built around precision, energy and performance.",
        introduction:
            "From crushing rhythm guitars and aggressive vocals to intricate bass performances, NOCTURNE provides a focused environment for capturing your music.",
        highlights: [
            "Vocal recording",
            "Electric guitar tracking",
            "Bass guitar recording",
            "DI recording",
            "Overdubs and layering",
            "Session preparation",
        ],
        process: [
            {
                title: "Pre-Production",
                description:
                    "Discuss your material, references, tuning and session requirements.",
            },
            {
                title: "Recording",
                description:
                    "Capture performances with attention to tone, timing and consistency.",
            },
            {
                title: "Session Delivery",
                description:
                    "Organise the recorded material for editing, mixing or further production.",
            },
        ],
        deliverables: [
            "Organised session recordings",
            "Multitrack audio files",
            "Recorded DI tracks where applicable",
        ],
        seoDescription:
            "Professional recording sessions for metalcore, djent and progressive metal at NOCTURNE.",
    },
    {
        slug: "mixing-mastering",
        title: "Mixing & Mastering",
        eyebrow: "MAKE EVERY ELEMENT HIT",
        description:
            "Modern, powerful mixes designed for clarity, impact and translation.",
        introduction:
            "Bring together massive guitars, defined low end, detailed drums and commanding vocals into a cohesive production.",
        highlights: [
            "Multitrack mixing",
            "Vocal processing",
            "Drum processing",
            "Guitar and bass balance",
            "Automation and effects",
            "Stereo mastering",
        ],
        process: [
            {
                title: "Project Review",
                description:
                    "Review your stems, production references and desired sonic direction.",
            },
            {
                title: "Mix Development",
                description:
                    "Build the balance, tone, dynamics and impact of the production.",
            },
            {
                title: "Final Delivery",
                description:
                    "Prepare the approved mix and master for the agreed delivery format.",
            },
        ],
        deliverables: [
            "Final stereo mix",
            "Mastered audio file",
            "Additional versions where agreed",
        ],
        seoDescription:
            "Modern metalcore, djent and progressive metal mixing and mastering services.",
    },
    {
        slug: "guitar-production",
        title: "Guitar Production",
        eyebrow: "PRECISION MEETS AGGRESSION",
        description:
            "Tight, articulate and powerful guitar production for modern heavy music.",
        introduction:
            "Develop the guitar sound your music demands, from extended-range low-tuned riffs to detailed atmospheric layers.",
        highlights: [
            "Rhythm guitar tracking",
            "Lead guitar recording",
            "DI capture",
            "Tone development",
            "Double and quad tracking",
            "Layering and arrangement",
        ],
        process: [
            {
                title: "Tone Design",
                description:
                    "Define the guitar sound around your tuning, instrument and references.",
            },
            {
                title: "Tracking",
                description:
                    "Record consistent performances with tight articulation and dynamics.",
            },
            {
                title: "Production",
                description:
                    "Refine layers and prepare the guitar recordings for the final mix.",
            },
        ],
        deliverables: [
            "Recorded guitar tracks",
            "DI recordings where applicable",
            "Organised guitar stems",
        ],
        seoDescription:
            "Professional heavy guitar recording and production for metalcore and djent.",
    },
    {
        slug: "drum-production",
        title: "Drum Production",
        eyebrow: "POWER IN EVERY HIT",
        description:
            "Detailed drum production for technical, dynamic and hard-hitting music.",
        introduction:
            "Create drum performances that balance precision, groove and impact while supporting the energy of your songs.",
        highlights: [
            "Drum arrangement consultation",
            "MIDI drum programming",
            "Drum editing",
            "Velocity refinement",
            "Drum sound design",
            "Mix preparation",
        ],
        process: [
            {
                title: "Arrangement",
                description:
                    "Develop drum parts that complement the riffs and song structure.",
            },
            {
                title: "Production",
                description:
                    "Refine timing, dynamics and sounds for a consistent performance.",
            },
            {
                title: "Delivery",
                description:
                    "Prepare the finished drum material for integration into the mix.",
            },
        ],
        deliverables: [
            "Produced drum tracks",
            "MIDI files where applicable",
            "Audio stems where agreed",
        ],
        seoDescription:
            "Modern metal drum programming, editing and production services.",
    },
    {
        slug: "music-production",
        title: "Full Music Production",
        eyebrow: "FROM IDEA TO RELEASE",
        description:
            "Collaborative production for singles, EPs and full-length albums.",
        introduction:
            "Turn your ideas into complete productions with guidance across arrangements, recording, editing and final delivery.",
        highlights: [
            "Song arrangement",
            "Pre-production",
            "Recording coordination",
            "Sound design",
            "Editing",
            "Mixing and mastering coordination",
        ],
        process: [
            {
                title: "Creative Direction",
                description:
                    "Establish the sound, goals, references and scope of your project.",
            },
            {
                title: "Production",
                description:
                    "Develop and record the music while refining arrangements and performances.",
            },
            {
                title: "Finalisation",
                description:
                    "Complete the agreed production stages and prepare final deliverables.",
            },
        ],
        deliverables: [
            "Completed production according to project scope",
            "Final audio files",
            "Additional stems where agreed",
        ],
        seoDescription:
            "Full music production for metalcore, djent and progressive metal artists.",
    },
    {
        slug: "editing-reamping",
        title: "Editing & Reamping",
        eyebrow: "REFINE EVERY DETAIL",
        description:
            "Precision editing and guitar reamping to strengthen your recordings.",
        introduction:
            "Improve consistency, timing and tonal flexibility while preserving the character of your performances.",
        highlights: [
            "Guitar editing",
            "Bass editing",
            "Vocal editing",
            "Timing alignment",
            "DI reamping",
            "Session cleanup",
        ],
        process: [
            {
                title: "Assessment",
                description:
                    "Review your recordings and establish the required editing work.",
            },
            {
                title: "Refinement",
                description:
                    "Edit the performances and develop tones where reamping is requested.",
            },
            {
                title: "Export",
                description:
                    "Deliver organised audio files ready for the next production stage.",
            },
        ],
        deliverables: [
            "Edited audio tracks",
            "Reamped tracks where requested",
            "Organised exported stems",
        ],
        seoDescription:
            "Professional guitar reamping, audio editing and session preparation.",
    },
];

export function getStudioService(slug: string) {
    return studioServices.find((service) => service.slug === slug);
}
