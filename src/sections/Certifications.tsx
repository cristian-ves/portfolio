"use client";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Container } from "@/components/layout";
import { certifications } from "@/data";

export const Certifications = () => {
    return (
        <Container id="Certifications">
            <h2 className="section-title">Certifications</h2>
            <p className="text-sm text-white/60">
                My full name is <span className="font-semibold text-cyan-400">Cristian Alejandro Vásquez Escobar</span>; some certificates show only part of it.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                {certifications.map(({ title, issuer, date, image, icon, href }) => (
                    <li key={title}>
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass-card h-full p-4 flex items-center gap-4 transition-colors hover:bg-white/10"
                        >
                            {image ? (
                                <Image src={image} alt="" width={72} height={72} className="shrink-0 rounded-md object-contain" />
                            ) : (
                                <span className="shrink-0 w-[72px] h-[72px] rounded-md bg-white/10 flex items-center justify-center">
                                    {icon && <FontAwesomeIcon icon={icon} className="text-3xl text-cyan-400" />}
                                </span>
                            )}
                            <span className="flex flex-col gap-1">
                                <span className="font-semibold text-sm text-white">{title}</span>
                                <span className="text-sm text-cyan-400">{issuer}</span>
                                <span className="text-xs text-white/50">{date}</span>
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </Container>
    );
};
