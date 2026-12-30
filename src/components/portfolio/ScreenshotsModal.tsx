"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { ScreenshotInterface } from "@/data";

interface ScreenshotsModalProps {
    folder: string;
    screenshots: ScreenshotInterface[];
    onClose: () => void;
}

const buttonClass = "cursor-pointer w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors";

export const ScreenshotsModal = ({ folder, screenshots, onClose }: ScreenshotsModalProps) => {
    const [index, setIndex] = useState(0);
    const total = screenshots.length;
    const { file, caption } = screenshots[index];
    const move = (step: number) => setIndex((i) => (i + step + total) % total);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + total) % total);
            if (e.key === "ArrowRight") setIndex((i) => (i + 1) % total);
        };
        document.addEventListener("keydown", handleKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "";
        };
    }, [onClose, total]);

    return createPortal(
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate__animated animate__fadeIn animate__faster"
            style={{ background: "rgba(5, 5, 8, 0.92)", backdropFilter: "blur(6px)" }}
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Screenshots"
                className="flex flex-col gap-3 w-full max-w-4xl max-h-full"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-end">
                    <button className={buttonClass} onClick={onClose} aria-label="Close">
                        <FontAwesomeIcon icon={faXmark} className="fa-fw text-white text-sm" />
                    </button>
                </div>

                <a
                    href={`/portfolio/screenshots/${folder}/${file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block w-full aspect-[4/3] max-h-[70vh] min-h-0"
                    title="Open full size"
                >
                    <Image
                        key={file}
                        src={`/portfolio/screenshots/${folder}/${file}`}
                        alt={caption}
                        fill
                        sizes="(max-width: 896px) 100vw, 896px"
                        className="object-contain"
                    />
                </a>

                <div className="flex items-center gap-3">
                    <button className={buttonClass} onClick={() => move(-1)} aria-label="Previous screenshot">
                        <FontAwesomeIcon icon={faChevronLeft} className="fa-fw text-white text-sm" />
                    </button>
                    <p className="flex-1 text-center text-sm text-white/80" aria-live="polite">
                        {caption}
                        <span className="block text-xs text-white/40">{index + 1} / {total}</span>
                    </p>
                    <button className={buttonClass} onClick={() => move(1)} aria-label="Next screenshot">
                        <FontAwesomeIcon icon={faChevronRight} className="fa-fw text-white text-sm" />
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
};
