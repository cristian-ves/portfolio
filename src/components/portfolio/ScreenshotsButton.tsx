"use client";
import { useCallback, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImages } from "@fortawesome/free-solid-svg-icons";
import { ScreenshotInterface } from "@/data";
import { ScreenshotsModal } from "./ScreenshotsModal";

interface ScreenshotsButtonProps {
    folder: string;
    screenshots: ScreenshotInterface[];
}

export const ScreenshotsButton = ({ folder, screenshots }: ScreenshotsButtonProps) => {
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);

    return (
        <>
            <button
                type="button"
                className="cursor-pointer flex items-center gap-2 py-1.5 px-3 text-sm text-white rounded-sm border border-white/20 bg-white/5 hover:bg-white/10 transition-colors"
                onClick={() => setOpen(true)}
            >
                <FontAwesomeIcon icon={faImages} className="fa-fw" />
                <span>Screenshots</span>
            </button>
            {open && <ScreenshotsModal folder={folder} screenshots={screenshots} onClose={close} />}
        </>
    );
};
