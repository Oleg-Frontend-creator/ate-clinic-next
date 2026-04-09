"use client";

import {useState} from "react";
import {motion} from "framer-motion";
import Image from "next/image";
import {X} from "lucide-react";
import {FadeIn, SectionHeader} from "@/components/ui";
import {GALLERY_IMAGES} from "@/data";

function GalleryItem({
                         img,
                         index,
                         onClick,
                     }: {
    img: typeof GALLERY_IMAGES[number];
    index: number;
    onClick: () => void;
}) {
    return (
        <FadeIn delay={index * 0.08} direction="none" className="contents">
            <motion.div
                whileHover={{scale: 1.02}}
                onClick={onClick}
                className="relative rounded-[--radius-2xl] overflow-hidden cursor-pointer group aspect-[4/3]"
            >
                <Image
                    src={img.src}
                    alt={img.label}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity
                        flex items-end p-4">
                    <span className="text-white text-sm font-semibold">{img.label}</span>
                </div>
            </motion.div>
        </FadeIn>
    );
}

function Lightbox({
                      img,
                      onClose,
                  }: {
    img: typeof GALLERY_IMAGES[number];
    onClose: () => void;
}) {
    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={img.label}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <button
                className="absolute top-4 right-4 text-white hover:opacity-70 transition-opacity"
                onClick={onClose}
                aria-label="Закрыть"
            >
                <X size={32}/>
            </button>
            <div
                className="relative max-w-4xl max-h-[85vh] w-full h-full"
                onClick={(e) => e.stopPropagation()}
            >
                <Image
                    src={img.src}
                    alt={img.label}
                    fill
                    className="object-contain rounded-[--radius-2xl]"
                />
            </div>
        </div>
    );
}

export function GallerySection() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <section id="gallery" className="section bg-subtle">
            <div className="container">
                <SectionHeader badge="Наша клиника" title="Галерея"/>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {GALLERY_IMAGES.map((img, i) => (
                        <GalleryItem
                            key={img.label}
                            img={img}
                            index={i}
                            onClick={() => setActiveIndex(i)}
                        />
                    ))}
                </div>
            </div>

            {activeIndex !== null && (
                <Lightbox
                    img={GALLERY_IMAGES[activeIndex]}
                    onClose={() => setActiveIndex(null)}
                />
            )}
        </section>
    );
}