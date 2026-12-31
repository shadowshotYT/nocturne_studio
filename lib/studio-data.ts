
export type PricingPackage = {
    id: string;
    name: string;
    duration: string;
    durationHours: number;
    pricePence: number;
    description: string;
    features: string[];
    featured?: boolean;
};

export const recordingPackages: PricingPackage[] = [
    {
        id: "recording-1",
        name: "Quick Session",
        duration: "1 Hour",
        durationHours: 1,
        pricePence: 4000,
        description:
            "Ideal for overdubs, short vocal sessions and DI tracking.",
        features: [
            "1-hour recording session",
            "Professional recording engineer",
            "Multitrack recording",
            "Session file export",
        ],
        featured: false,
    },
    {
        id: "recording-2",
        name: "Focused Session",
        duration: "2 Hours",
        durationHours: 2,
        pricePence: 7500,
        description:
            "Perfect for vocal tracking, guitars and focused recording sessions.",
        features: [
            "2-hour recording session",
            "Professional recording engineer",
            "Multitrack recording",
            "Session file export",
        ],
        featured: false,
    },
    {
        id: "recording-4",
        name: "Half Day",
        duration: "4 Hours",
        durationHours: 4,
        pricePence: 14000,
        description:
            "More time for tracking, layering and creative production.",
        features: [
            "4-hour recording session",
            "Professional recording engineer",
            "Multitrack recording",
            "Session file export",
            "Suitable for extended tracking",
        ],
        featured: true,
    },
    {
        id: "recording-8",
        name: "Full Day",
        duration: "8 Hours",
        durationHours: 8,
        pricePence: 26000,
        description:
            "A dedicated day for serious recording and production.",
        features: [
            "8-hour recording session",
            "Professional recording engineer",
            "Multitrack recording",
            "Session file export",
            "Suitable for larger projects",
        ],
        featured: false,
    },
];

export function formatGBP(pricePence: number): string {
    return new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(pricePence / 100);
}
