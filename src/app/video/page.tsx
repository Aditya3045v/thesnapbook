"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import styles from "./video.module.css";

const videos = [
    { id: 1, title: "Fashion Week '25", src: "/photos/pexels-photo-30937418.jpeg" },
    { id: 2, title: "Urban Documentary", src: "/photos/pexels-photo-3989394.jpeg" },
    { id: 3, title: "Music Video: Echoes", src: "/photos/pexels-photo-35579435.webp" },
    { id: 4, title: "Brand Campaign", src: "/photos/pexels-photo-13729108.jpeg" },
];

export default function Video() {
    return (
        <main className={styles.main}>
            <Navbar />
            <div className={styles.container}>
                <ScrollReveal>
                    <div className={styles.header}>
                        <h1 className={styles.title}>Cinematography</h1>
                    </div>
                </ScrollReveal>

                <div className={styles.grid}>
                    {videos.map((vid, i) => (
                        <ScrollReveal key={vid.id} width="100%" delay={i * 0.1}>
                            <div className={styles.videoItem}>
                                <Image src={vid.src} alt={vid.title} fill className={styles.thumbnail} />
                                <div className={styles.playIcon}></div>
                                <div className={styles.info}>
                                    <h3 className={styles.videoTitle}>{vid.title}</h3>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
