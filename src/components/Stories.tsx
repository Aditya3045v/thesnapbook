"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ui/ScrollReveal";
import styles from "./Stories.module.css";
import { useRef } from "react";

const stories = [
    {
        title: "vogue editorial",
        desc: "A deep dive into the avant-garde fashion scene of Milan, capturing the raw essence of modern renaissance.",
        img: "/photos/pexels-photo-30937418.jpeg",
        link: "/work",
        status: "live"
    },
    {
        title: "urban manifesto",
        desc: "Documenting the brutalist architecture of London's underground, exploring the relationship between concrete and light.",
        img: "/photos/pexels-photo-3989394.jpeg",
        link: null, // "soon"
        status: "soon"
    },
    {
        title: "neon noir",
        desc: "A cinematic exploration of Tokyo's nightscape, blending cyberpunk aesthetics with traditional street photography.",
        img: "/photos/pexels-photo-35579435.webp",
        link: null, // "soon"
        status: "soon"
    },
    {
        title: "silent portraits",
        desc: "An intimate series focusing on micro-expressions and the stories told through silence and gaze.",
        img: "/photos/pexels-photo-19049367.webp",
        link: null, // "soon"
        status: "soon"
    }
];

export default function Stories() {
    const scrollRef = useRef<HTMLDivElement>(null);

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <ScrollReveal>
                    <div className={styles.header}>
                        <h2 className={styles.heading}>Selected Stories</h2>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.2} width="100%">
                    <div className={styles.carousel} ref={scrollRef}>
                        {stories.map((story, i) => (
                            story.link ? (
                                <Link key={i} href={story.link} className={styles.card}>
                                    <div className={styles.imageWrapper}>
                                        <Image
                                            src={story.img}
                                            alt={story.title}
                                            fill
                                            className={styles.cardImage}
                                            sizes="(max-width: 768px) 85vw, 400px"
                                        />
                                    </div>
                                    <div className={styles.info}>
                                        <div>
                                            <h3 className={styles.title}>{story.title}</h3>
                                            <p className={styles.description}>{story.desc}</p>
                                        </div>
                                        <div className={styles.footer}>
                                            <div className={styles.arrowBtn}>
                                                <svg viewBox="0 0 24 24" fill="none" className={styles.arrowIcon} xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ) : (
                                <div key={i} className={styles.card}>
                                    <div className={styles.imageWrapper}>
                                        <Image
                                            src={story.img}
                                            alt={story.title}
                                            fill
                                            className={styles.cardImage}
                                            sizes="(max-width: 768px) 85vw, 400px"
                                        />
                                    </div>
                                    <div className={styles.info}>
                                        <div>
                                            <h3 className={styles.title}>{story.title}</h3>
                                            <p className={styles.description}>{story.desc}</p>
                                        </div>
                                        <div className={styles.footer}>
                                            <div className={styles.tag}>coming soon...</div>
                                        </div>
                                    </div>
                                </div>
                            )
                        ))}
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
