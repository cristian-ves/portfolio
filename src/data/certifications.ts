import { IconDefinition, faReact } from "@fortawesome/free-brands-svg-icons";
import { faCode } from "@fortawesome/free-solid-svg-icons";

export interface CertificationInterface {
    title: string;
    issuer: string;
    date: string;
    // Badge art; courses without one show an icon instead.
    image?: string;
    icon?: IconDefinition;
    href: string;
}

const credlyImage = (path: string) => `https://images.credly.com/images/${path}`;
const credlyBadge = (id: string) => `https://www.credly.com/badges/${id}`;

// Ordered by relevance to a full-stack developer role.
export const certifications: CertificationInterface[] = [
    {
        title: "Certified Associate: Integration Developer",
        issuer: "Boomi",
        date: "Feb 2026 · valid until 2031",
        image: credlyImage("245a78a3-0e60-41da-b04e-b1aa1faa662f/blob"),
        href: credlyBadge("eef70824-5a7a-48e6-9832-78acbe2a74df"),
    },
    {
        title: "Certified Developer Practitioner",
        issuer: "Solace",
        date: "Feb 2026 · valid until 2028",
        image: "/certificates/solace-developer-practitioner.png",
        href: "/certificates/solace-developer-practitioner.pdf",
    },
    {
        title: "Certified Event-Driven Architecture Practitioner",
        issuer: "Solace",
        date: "Feb 2026 · valid until 2028",
        image: "/certificates/solace-eda-practitioner.png",
        href: "/certificates/solace-eda-practitioner.pdf",
    },
    {
        title: "React PRO: advanced patterns",
        issuer: "Udemy · DevTalles",
        date: "Jul 2026 · 25-hour course",
        icon: faReact,
        href: "https://www.udemy.com/certificate/UC-fb8e8bd7-b6cb-4f6f-9d7f-7eb645a83eb9/",
    },
    {
        title: "SOLID Principles and Clean Code",
        issuer: "Udemy · DevTalles",
        date: "Aug 2026 · 6.5-hour course",
        icon: faCode,
        href: "https://www.udemy.com/certificate/UC-ef6faf5c-5571-4527-a29d-38bc58d49e67/",
    },
    {
        title: "Certified Solutions Consultant",
        issuer: "Solace",
        date: "Feb 2026 · valid until 2028",
        image: "/certificates/solace-solutions-consultant.png",
        href: "/certificates/solace-solutions-consultant.pdf",
    },
    {
        title: "Linux Essentials",
        issuer: "Cisco",
        date: "May 2026",
        image: credlyImage("e8fe3d67-2967-43d0-bc4a-7a268a37f47b/image.png"),
        href: credlyBadge("b609aad6-895d-4b28-b703-32f2fb9279e5"),
    },
    {
        title: "Cybersecurity Fundamentals",
        issuer: "IBM SkillsBuild",
        date: "Dec 2026",
        image: credlyImage("50b96632-6cbb-40b7-ac0e-b83f49ff7f94/image.png"),
        href: credlyBadge("ce8a453a-c95f-4317-b575-ba601ecd3acc"),
    },
];
