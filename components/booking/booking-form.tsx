
"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CalendarDays } from "lucide-react";

import {
    recordingPackages,
    formatGBP,
} from "@/lib/studio-data";

type BookingFormProps = {
    initialPackage?: string;
};

export function BookingForm({
                                initialPackage = "",
                            }: BookingFormProps) {
    const [packageId, setPackageId] = useState(
        recordingPackages.some((pkg) => pkg.id === initialPackage)
            ? initialPackage
            : recordingPackages[0].id
    );

    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [notes, setNotes] = useState("");

    const selectedPackage = recordingPackages.find(
        (pkg) => pkg.id === packageId
    );

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!selectedPackage) return;

        const subject = encodeURIComponent(
            `Studio Booking Request - ${selectedPackage.name}`
        );

        const body = encodeURIComponent(
            [
                `Name: ${name}`,
                `Email: ${email}`,
                `Package: ${selectedPackage.name}`,
                `Duration: ${selectedPackage.duration}`,
                `Indicative Price: ${formatGBP(selectedPackage.pricePence)}`,
                `Preferred Date: ${date}`,
                `Preferred Start Time: ${time}`,
                "",
                "Project Details:",
                notes || "Not provided",
                "",
                "This is a booking request, not a confirmed reservation.",
            ].join("\n")
        );

        window.location.assign(
            `mailto:hello@example.com?subject=${subject}&body=${body}`
        );
    }

    const inputClass =
        "w-full border border-white/10 bg-[#090a0c] px-4 py-4 text-white outline-none transition focus:border-[#d72638]";

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            {/* Package Selection */}
            <div>
                <h2 className="font-display mb-6 text-2xl font-bold uppercase">
                    01 / SELECT YOUR SESSION
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                    {recordingPackages.map((pkg) => {
                        const selected = packageId === pkg.id;

                        return (
                            <label
                                key={pkg.id}
                                className={`cursor-pointer border p-5 transition ${
                                    selected
                                        ? "border-[#d72638] bg-[#d72638]/10"
                                        : "border-white/10 bg-[#141518] hover:border-white/30"
                                }`}
                            >
                                <input
                                    type="radio"
                                    name="package"
                                    value={pkg.id}
                                    checked={selected}
                                    onChange={() => setPackageId(pkg.id)}
                                    className="sr-only"
                                />

                                <span className="font-display block text-xl font-bold uppercase">
                  {pkg.name}
                </span>

                                <span className="mt-2 block text-sm text-zinc-400">
                  {pkg.duration}
                </span>

                                <span className="font-display mt-5 block text-2xl font-bold text-[#d72638]">
                  {formatGBP(pkg.pricePence)}
                </span>
                            </label>
                        );
                    })}
                </div>
            </div>

            {/* Preferred Date */}
            <div>
                <h2 className="font-display mb-6 text-2xl font-bold uppercase">
                    02 / PREFERRED SESSION TIME
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="booking-date" className="mb-3 block text-sm text-zinc-300">
                            Preferred Date *
                        </label>

                        <input
                            id="booking-date"
                            type="date"
                            required
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label htmlFor="booking-time" className="mb-3 block text-sm text-zinc-300">
                            Preferred Start Time *
                        </label>

                        <select
                            id="booking-time"
                            required
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className={inputClass}
                        >
                            <option value="">Choose a time</option>
                            {[
                                "09:00",
                                "10:00",
                                "11:00",
                                "12:00",
                                "13:00",
                                "14:00",
                                "15:00",
                                "16:00",
                                "17:00",
                                "18:00",
                            ].map((slot) => (
                                <option key={slot} value={slot}>
                                    {slot}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <p className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
                    <CalendarDays size={15} />
                    Requested times are subject to studio availability.
                </p>
            </div>

            {/* Contact Details */}
            <div>
                <h2 className="font-display mb-6 text-2xl font-bold uppercase">
                    03 / YOUR DETAILS
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="booking-name" className="mb-3 block text-sm text-zinc-300">
                            Your Name *
                        </label>

                        <input
                            id="booking-name"
                            required
                            maxLength={100}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label htmlFor="booking-email" className="mb-3 block text-sm text-zinc-300">
                            Email Address *
                        </label>

                        <input
                            id="booking-email"
                            type="email"
                            required
                            maxLength={254}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className={inputClass}
                        />
                    </div>
                </div>

                <div className="mt-5">
                    <label htmlFor="booking-notes" className="mb-3 block text-sm text-zinc-300">
                        Tell Us About Your Project
                    </label>

                    <textarea
                        id="booking-notes"
                        rows={5}
                        maxLength={3000}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Band name, genre, instruments, recording requirements..."
                        className={inputClass}
                    />
                </div>
            </div>

            {/* Summary */}
            <div className="border border-[#d72638]/30 bg-[#160b0e] p-7">
                <h3 className="font-display text-xl font-bold uppercase">
                    SESSION SUMMARY
                </h3>

                {selectedPackage && (
                    <div className="mt-5 flex items-center justify-between gap-4">
            <span className="text-sm text-zinc-300">
              {selectedPackage.name} — {selectedPackage.duration}
            </span>

                        <span className="font-display text-2xl font-bold">
              {formatGBP(selectedPackage.pricePence)}
            </span>
                    </div>
                )}

                <p className="mt-5 text-xs leading-6 text-zinc-400">
                    Indicative pricing. No payment will be taken and
                    no booking is confirmed by submitting this request.
                </p>
            </div>

            <button type="submit" className="btn-primary w-full">
                Prepare Booking Request
                <ArrowUpRight size={19} />
            </button>

            <p className="text-center text-xs text-zinc-500">
                Your email application will open with the request
                prefilled. You must send the email yourself.
            </p>
        </form>
    );
}
