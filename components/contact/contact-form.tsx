
"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

const services = [
    "Recording Sessions",
    "Mixing & Mastering",
    "Guitar & Bass Production",
    "Drum Recording",
    "Full Music Production",
    "Other Enquiry",
];

export function ContactForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [service, setService] = useState("");
    const [message, setMessage] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const subject = encodeURIComponent(
            `Studio Enquiry - ${service || "General"}`
        );

        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`
        );

        window.location.href =
            `mailto:hello@example.com?subject=${subject}&body=${body}`;
    }

    const fieldClass =
        "w-full border border-white/10 bg-[#090a0c] px-4 py-4 text-white outline-none transition focus:border-[#d72638]";

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
                <div>
                    <label htmlFor="contact-name" className="mb-3 block text-sm text-zinc-300">
                        Your Name *
                    </label>
                    <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={100}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className={fieldClass}
                    />
                </div>

                <div>
                    <label htmlFor="contact-email" className="mb-3 block text-sm text-zinc-300">
                        Email Address *
                    </label>
                    <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={254}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={fieldClass}
                    />
                </div>
            </div>

            <div>
                <label htmlFor="contact-service" className="mb-3 block text-sm text-zinc-300">
                    Service
                </label>

                <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className={fieldClass}
                >
                    <option value="">Select a service</option>
                    {services.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label htmlFor="contact-message" className="mb-3 block text-sm text-zinc-300">
                    Tell Us About Your Project *
                </label>

                <textarea
                    id="contact-message"
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={7}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your band, project, recording requirements and goals..."
                    className={fieldClass}
                />
            </div>

            <button type="submit" className="btn-primary">
                Prepare Email Enquiry
                <ArrowUpRight size={18} />
            </button>

            <p className="text-xs leading-6 text-zinc-500">
                This opens your email application. Your enquiry
                is not submitted automatically.
            </p>
        </form>
    );
}
