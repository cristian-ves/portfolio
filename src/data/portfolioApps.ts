import {
    IconDefinition,
    faReact,
} from "@fortawesome/free-brands-svg-icons";

export interface BadgeInterface {
    icon: IconDefinition | string;
    text: string;
}

export interface PortfolioAppInterface {
    title: string;
    src: string;
    desc: string;
    badges: BadgeInterface[];
    github: string | { frontend: string; backend: string };
    deploy: string;
    featured: boolean;
    coldStart?: boolean;
    video?: string;
}

export const portfolioApps: PortfolioAppInterface[] = [
    {
        title: "E-Commerce Platform",
        src: "ecommerce",
        desc: "Full-stack e-commerce platform with four role-based dashboards: buyers can browse, filter, and purchase products with real-time cart updates; sellers list items pending moderator approval; logistics manages deliveries; and admins access employee management and sales reports. Built as a solo project with JWT auth, optimistic UI, and demo accounts for instant role switching.",
        badges: [
            { icon: "springboot", text: "Spring Boot" },
            { icon: faReact, text: "React" },
            { icon: "typescript", text: "Typescript" },
            { icon: "postgresql", text: "PostgreSQL" },
            { icon: "redux", text: "Redux" },
            { icon: "java", text: "Java" },
        ],
        github: {
            frontend: "https://github.com/cristian-ves/ecommerce-frontend",
            backend: "https://github.com/cristian-ves/ecommerce-backend",
        },
        deploy: "https://ecommerce-cav.netlify.app",
        featured: true,
        coldStart: true,
        video: "ecommerce",
    },
    {
        title: "SyncHouse",
        src: "synchouse",
        desc: "Real-time distribution center simulator where Java threads compete for shared resources. Compares three scheduling policies, detects deadlocks with a matrix algorithm, resolves them by rollback or prevents them through global resource ordering, and connects reception and inventory with a bounded buffer. The live state is streamed to the browser over WebSockets.",
        badges: [
            { icon: "springboot", text: "Spring Boot" },
            { icon: faReact, text: "React" },
            { icon: "typescript", text: "Typescript" },
            { icon: "socketdotio", text: "WebSockets" },
            { icon: "java", text: "Java" },
            { icon: "redux", text: "Redux" },
        ],
        github: "https://github.com/cristian-ves/synchouse",
        deploy: "https://synchouse.netlify.app",
        featured: true,
        coldStart: true,
        video: "synchouse",
    },
    {
        title: "Librería Oskar",
        src: "libreria-oskar",
        desc: "Inventory system and public book catalog for a bookstore in Guatemala: ISBN scanning, stock movements, in-store sales, reports and staff roles. A freelance team project built with AI agents; the interface is in Spanish.",
        badges: [
            { icon: faReact, text: "React" },
            { icon: "nodedotjs", text: "Node.js" },
            { icon: "express", text: "Express" },
            { icon: "postgresql", text: "PostgreSQL" },
            { icon: "tailwindcss", text: "Tailwind" },
        ],
        github: "https://github.com/cristian-ves/libreria-oskar-system",
        deploy: "https://libreria-oskar.netlify.app",
        featured: true,
        coldStart: true,
        video: "libreria-oskar",
    },
    {
        title: "SysHub",
        src: "syshub",
        desc: "Academic social platform for engineering students: share course projects with attachments, publish articles, vote, comment and save favorites, with role-based access for admins, assistants and students.",
        badges: [
            { icon: "springboot", text: "Spring Boot" },
            { icon: faReact, text: "React" },
            { icon: "typescript", text: "Typescript" },
            { icon: "postgresql", text: "PostgreSQL" },
            { icon: "java", text: "Java" },
            { icon: "redux", text: "Redux" },
        ],
        github: "https://github.com/cristian-ves/syshub-frontend",
        deploy: "https://syshub.netlify.app",
        featured: false,
        coldStart: true,
        video: "syshub",
    },
    {
        title: "Packages app",
        src: "packages",
        desc: "A web system for tracking packages, managing storage, automating logistics and calculating costs, with role-based access for administrators, operators and receptionists.",
        badges: [
            { icon: faReact, text: "React" },
            { icon: "go", text: "Go" },
            { icon: "mysql", text: "MySql" },
            { icon: "tailwind", text: "Tailwind" },
        ],
        github: {
            frontend: "https://github.com/cristian-ves/paqueteria-frontend",
            backend: "https://github.com/cristian-ves/paqueteria-backend",
        },
        deploy: "https://google.com",
        featured: false,
    },
    {
        title: "Hospital Emergency System",
        src: "hospital",
        desc: "Real-time concurrent hospital emergency simulator built with Spring Boot and React. Features priority-based patient triage, semaphore-controlled resource pools, WebSocket live updates via STOMP/SockJS, and Redux Toolkit for reactive state management. Implements deadlock detection and resolution using Coffman conditions.",
        badges: [
            { icon: "springboot", text: "Spring Boot" },
            { icon: faReact, text: "React" },
            { icon: "typescript", text: "Typescript" },
            { icon: "socketdotio", text: "WebSockets" },
            { icon: "java", text: "Java" },
            { icon: "redux", text: "Redux" },
        ],
        github: {
            frontend: "https://github.com/cristian-ves/hospital-frontend",
            backend: "https://github.com/cristian-ves/hospital-backend",
        },
        deploy: "https://hospital-emergency-room.netlify.app",
        featured: false,
        coldStart: true,
        video: "hospital",
    },
    {
        title: "Trilingua",
        src: "trilingua",
        desc: "Web IDE and compiler for three invented languages that work together in one program. Performs lexical, syntactic and semantic analysis, generates quadruples and 64-bit RISC-V assembly, and runs the result in an emulator with an interactive console.",
        badges: [
            { icon: "springboot", text: "Spring Boot" },
            { icon: faReact, text: "React" },
            { icon: "java", text: "Java" },
            { icon: "docker", text: "Docker" },
        ],
        github: "https://github.com/cristian-ves/trilingua",
        deploy: "https://trilingua.netlify.app",
        featured: false,
        coldStart: true,
        video: "trilingua",
    },
];
