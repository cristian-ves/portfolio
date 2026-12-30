import {
    IconDefinition,
    faDocker, faNodeJs, faReact,
} from "@fortawesome/free-brands-svg-icons";

export interface BadgeInterface {
    icon: IconDefinition | string;
    text: string;
}

export interface ScreenshotInterface {
    file: string;
    caption: string;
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
    screenshots?: ScreenshotInterface[];
}

export const portfolioApps: PortfolioAppInterface[] = [
    {
        title: "Librería Oskar",
        src: "libreria-oskar",
        desc: "Inventory system and public book catalog for a bookstore in Guatemala: ISBN scanning, stock movements, in-store sales, reports and staff roles. Employees register books, receive stock and sell; administrators also manage prices, users, branches and reports. A freelance team project built with AI agents; the interface is in Spanish.",
        badges: [
            { icon: faReact, text: "React" },
            { icon: faNodeJs, text: "Node.js" },
            { icon: "postgresql", text: "PostgreSQL" },
        ],
        github: "https://github.com/cristian-ves/libreria-oskar-system",
        deploy: "https://libreria-oskar.netlify.app",
        featured: true,
        coldStart: true,
        video: "libreria-oskar",
        screenshots: [
            { file: "public-catalog.jpg", caption: "Public: book catalog with search, categories, stock and price" },
            { file: "employee-menu.jpg", caption: "Employee: menu limited to registering, inventory and sales" },
            { file: "employee-register.jpg", caption: "Employee: ISBN lookup and stock intake" },
            { file: "employee-new-sale.jpg", caption: "Employee: in-store sale with several books and payment method" },
            { file: "admin-menu.jpg", caption: "Admin: same menu plus the administration section" },
            { file: "admin-inventory.jpg", caption: "Admin: inventory with low-stock alerts, exits, adjustments and movement history" },
            { file: "admin-sales.jpg", caption: "Admin: sales history with seller, method and status" },
            { file: "admin-reports.jpg", caption: "Admin: daily cash summary with Excel and PDF export" },
            { file: "admin-books.jpg", caption: "Admin: edit and deactivate books" },
            { file: "admin-users.jpg", caption: "Admin: user accounts and roles" },
            { file: "admin-branches.jpg", caption: "Admin: branches and warehouses" },
        ],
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
        featured: true,
        coldStart: true,
        video: "syshub",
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
            { icon: faDocker, text: "Docker" },
        ],
        github: "https://github.com/cristian-ves/trilingua",
        deploy: "https://trilingua.netlify.app",
        featured: false,
        coldStart: true,
        video: "trilingua",
        screenshots: [
            { file: "run.jpg", caption: "Compile and run a program written in all three languages" },
            { file: "errors.jpg", caption: "Semantic errors with their line and column" },
            { file: "quadruples.jpg", caption: "Generated intermediate code (quadruples)" },
            { file: "assembly.jpg", caption: "Generated RISC-V 64-bit assembly" },
        ],
    },
];
