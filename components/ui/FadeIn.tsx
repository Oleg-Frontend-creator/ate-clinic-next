"use client";

import { useRef } from "react";
import { motion, useInView, type TargetAndTransition } from "framer-motion";

type Direction = "up" | "down" | "left" | "right" | "none";

interface FadeInProps {
    children: React.ReactNode;
    delay?: number;
    duration?: number;
    direction?: Direction;
    once?: boolean;
    margin?: string;
    whileHover?: TargetAndTransition;
    className?: string;
    style?: React.CSSProperties;
    onClick?: () => void;
}

const OFFSETS: Record<Direction, { x?: number; y?: number }> = {
    up:    { y: 30  },
    down:  { y: -30 },
    left:  { x: 30  },
    right: { x: -30 },
    none:  {},
};

export function FadeIn({
                           children,
                           delay = 0,
                           duration = 0.5,
                           direction = "up",
                           once = true,
                           margin = "-60px",
                           whileHover,
                           className,
                           style,
                           onClick,
                       }: FadeInProps) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once, margin } as Parameters<typeof useInView>[1]);

    const offset = OFFSETS[direction];
    const hidden = { opacity: 0, ...offset };
    const visible = { opacity: 1, x: 0, y: 0 };

    return (
        <motion.div
            ref={ref}
            initial={hidden}
            animate={inView ? visible : hidden}
            transition={{ duration, delay, ease: "easeOut" }}
            whileHover={whileHover}
            className={className}
            style={style}
            onClick={onClick}
        >
            {children}
        </motion.div>
    );
}