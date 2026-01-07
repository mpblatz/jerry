import { useState, useEffect } from "react";

interface Keys {
    forward: boolean;
    backward: boolean;
    left: boolean;
    right: boolean;
}

export function useKeyboardControls() {
    const [keys, setKeys] = useState<Keys>({
        forward: false,
        backward: false,
        left: false,
        right: false,
    });

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const key = e.key.toLowerCase();

            setKeys((prev) => {
                switch (key) {
                    case "w":
                    case "arrowup":
                        return { ...prev, forward: true };
                    case "s":
                    case "arrowdown":
                        return { ...prev, backward: true };
                    case "a":
                    case "arrowleft":
                        return { ...prev, left: true };
                    case "d":
                    case "arrowright":
                        return { ...prev, right: true };
                    default:
                        return prev;
                }
            });
        };

        const handleKeyUp = (e: KeyboardEvent) => {
            const key = e.key.toLowerCase();

            setKeys((prev) => {
                switch (key) {
                    case "w":
                    case "arrowup":
                        return { ...prev, forward: false };
                    case "s":
                    case "arrowdown":
                        return { ...prev, backward: false };
                    case "a":
                    case "arrowleft":
                        return { ...prev, left: false };
                    case "d":
                    case "arrowright":
                        return { ...prev, right: false };
                    default:
                        return prev;
                }
            });
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
        };
    }, []);

    return keys;
}
