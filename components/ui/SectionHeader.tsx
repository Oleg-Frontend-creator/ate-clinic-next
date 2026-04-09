import {FadeIn} from "@/components/ui";

interface SectionHeaderProps {
    badge: string;
    title: string;
    className?: string;
}

export function SectionHeader({ badge, title, className = "text-center mb-14" }: SectionHeaderProps) {
    return (
        <FadeIn className={className}>
        <span className="section-badge">{badge}</span>
            <h2>{title}</h2>
            </FadeIn>
    );
}