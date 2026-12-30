import { Container } from "@/components/layout/Container";

const experience = [
    {
        role: "Freelance Developer",
        place: "Librería Oskar",
        period: "Second half of 2026",
        desc: "Internal inventory system and public book catalog for a bookstore in my city, built with AI agents.",
    },
    {
        role: "Freelance Developer",
        place: "Facade painting business, Spain",
        period: "December 2023",
        desc: "Remote delivery of a website showcasing the client's work, with a contact and quote request form.",
    },
    {
        role: "Senior Customer Service Specialist",
        place: "TELUS Digital",
        period: "Sep 2022 – May 2025",
        desc: "Supported international clients, building a practical understanding of user behavior and UX pain points.",
    },
];

export const AboutMe = () => {
    return (
        <Container id="About me" as="article">
            <h2 className="section-title">About me</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white/75 leading-relaxed">
                <p>
                    I{"'"}m a <strong className="text-cyan-400 font-semibold">Software Developer</strong> focused on{" "}
                    <strong className="text-cyan-400 font-semibold">frontend development</strong> with{" "}
                    <strong className="text-cyan-400 font-semibold">React.js</strong> and{" "}
                    <strong className="text-cyan-400 font-semibold">Next.js</strong>, backed by solid experience engineering backends with{" "}
                    <strong className="text-cyan-400 font-semibold">Java</strong>,{" "}
                    <strong className="text-cyan-400 font-semibold">Spring Boot</strong>, and{" "}
                    <strong className="text-cyan-400 font-semibold">WebSockets</strong>. I apply layered architecture
                    principles and work comfortably with <strong className="text-cyan-400 font-semibold">SQL databases</strong> across the full stack.
                </p>
                <p>
                    I{"'"}m in my <strong className="text-cyan-400 font-semibold">4th year of Systems Engineering</strong> at
                    the <strong className="text-cyan-400 font-semibold">University of San Carlos of Guatemala</strong> and
                    have expanded my knowledge through{" "}
                    <strong className="text-cyan-400 font-semibold">Udemy</strong>,{" "}
                    <strong className="text-cyan-400 font-semibold">Codecademy</strong>, and{" "}
                    <strong className="text-cyan-400 font-semibold">freeCodeCamp</strong> — starting my journey back in 2021.
                </p>
                <p>
                    I value <strong className="text-cyan-400 font-semibold">continuous learning, teamwork</strong>, and{" "}
                    <strong className="text-cyan-400 font-semibold">clean, maintainable code</strong> — always looking for
                    opportunities to grow and contribute to impactful projects.
                </p>
            </div>
            <h3 className="font-semibold text-lg mt-6 mb-3">Experience</h3>
            <ul className="flex flex-col gap-3">
                {experience.map(({ role, place, period, desc }) => (
                    <li key={role + place} className="glass-card p-4 flex flex-col gap-1">
                        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
                            <p className="font-semibold text-sm text-cyan-400">{role} · {place}</p>
                            <p className="text-xs text-white/50">{period}</p>
                        </div>
                        <p className="text-white/75 text-sm">{desc}</p>
                    </li>
                ))}
            </ul>
        </Container>
    );
};