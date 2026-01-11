"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ui/ScrollReveal";
import styles from "./Exhibition.module.css";

// Using our local high quality assets
const row1Images = [
    { src: "/photos/pexels-photo-30937418.jpeg", alt: "Exhibition 1", style: styles.row1Img1 }, // Portrait
    { src: "/photos/pexels-photo-13729108.jpeg", alt: "Exhibition 2", style: styles.row1Img2 }, // Fashion
    { src: "/photos/pexels-photo-35579435.webp", alt: "Exhibition 3", style: styles.row1Img3 }, // Artistic
    { src: "/photos/pexels-photo-2794868.webp", alt: "Exhibition 4", style: styles.row1Img4 }, // Fashion B&W
    { src: "/photos/pexels-photo-19049367.webp", alt: "Exhibition 5", style: styles.row1Img5 }, // Portrait
];

const row2Images = [
    { src: "/photos/pexels-photo-16249331.jpeg", alt: "Exhibition 6", style: styles.row2Img1 },
    { src: "/photos/pexels-photo-17686836.jpeg", alt: "Exhibition 7", style: styles.row2Img2 },
    { src: "/photos/pexels-photo-3989394.jpeg", alt: "Exhibition 8", style: styles.row2Img3 },
];

export default function Exhibition() {
    return (
        <section className={styles.section}>
            <ScrollReveal width="100%">
                <div className={styles.header}>
                    <div className={styles.headerText}>may 15—18, 2026</div>
                    <div className={styles.headerText}>exhibition 2—LINEAGE</div>
                    {/* Mobile hidden/visible handled in CSS if needed, but flex wrap works fine */}
                    <div className={styles.headerText}>Paris, France</div>
                </div>
            </ScrollReveal>

            <ScrollReveal width="100%" delay={0.2}>
                <div className={styles.imageRow}>
                    {row1Images.map((img, i) => (
                        <Link key={i} href="/work" className={`${styles.imageContainer} ${img.style}`}>
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className={styles.image}
                                sizes="(max-width: 768px) 50vw, 20vw"
                            />
                        </Link>
                    ))}
                </div>
            </ScrollReveal>

            <ScrollReveal width="100%" delay={0.3}>
                <div className={styles.links}>
                    <div className={styles.linkItem}>
                        <Link href="/work" className={styles.link}>view the exhibition</Link>
                    </div>
                    <div className={styles.linkItem}>
                        <Link href="/label" className={styles.link}>shop the prints</Link>
                    </div>
                </div>
            </ScrollReveal>

            <ScrollReveal width="100%" delay={0.4}>
                <div className={styles.imageRow}>
                    {row2Images.map((img, i) => (
                        <Link key={i} href="/work" className={`${styles.imageContainer} ${img.style}`}>
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className={styles.image}
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </Link>
                    ))}
                </div>
            </ScrollReveal>
        </section>
    );
}
