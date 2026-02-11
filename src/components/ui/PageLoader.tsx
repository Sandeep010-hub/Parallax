import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+";

const ScrambleText = ({ text }: { text: string }) => {
    const [displayText, setDisplayText] = useState(text.split("").map(() => CHARS[Math.floor(Math.random() * CHARS.length)]).join(""));
    const [isDone, setIsDone] = useState(false);

    useEffect(() => {
        let iteration = 0;
        const interval = setInterval(() => {
            setDisplayText((prev) =>
                prev
                    .split("")
                    .map((letter, index) => {
                        if (index < iteration) {
                            return text[index];
                        }
                        return CHARS[Math.floor(Math.random() * CHARS.length)];
                    })
                    .join("")
            );

            if (iteration >= text.length) {
                clearInterval(interval);
                setIsDone(true);
            }

            iteration += 1 / 3; // Slower resolve speed
        }, 25);

        return () => clearInterval(interval);
    }, [text]);

    return (
        <span className="font-editorial text-4xl md:text-6xl font-black tracking-tight text-slate-900 uppercase">
            {displayText}
        </span>
    );
};

export const PageLoader = () => {
    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
        >
            <div className="relative flex flex-col items-center gap-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <ScrambleText text="PARALLAX" />
                </motion.div>

                <div className="h-1 w-32 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-slate-900"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 3.5, ease: "easeInOut" }}
                    />
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xs font-mono text-slate-400 uppercase tracking-widest"
                >
                    Initializing Core...
                </motion.p>
            </div>
        </motion.div>
    );
};
