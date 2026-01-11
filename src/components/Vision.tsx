"use client";

import Image from 'next/image';
import { ScrollReveal } from './ui/ScrollReveal';
import styles from './Vision.module.css';

const visionItems = [
    {
        id: 1,
        title: 'Creative Direction',
        desc: 'We define the aesthetic compass for your project, ensuring every shot aligns with your brand identity.',
        src: '/photos/pexels-photo-35579435.webp'
    },
    {
        id: 2,
        title: 'High-End Production',
        desc: 'State-of-the-art equipment and lighting techniques to craft cinematic visual experiences.',
        src: '/photos/pexels-photo-13729108.jpeg'
    },
    {
        id: 3,
        title: 'Color Grading', // Shortened for cleaner look
        desc: 'Detailed post-production to enhance mood, color, and texture without losing authenticity.',
        src: '/photos/pexels-photo-17686836.jpeg'
    },
    {
        id: 4,
        title: 'Editorial Styling',
        desc: 'Expert styling and set design to elevate your narrative and create striking compositions.',
        src: '/photos/pexels-photo-2587176.webp'
    },
    {
        id: 5,
        title: 'Portraiture',
        desc: 'Capturing the raw essence of personality through intimate and powerful lighting setups.',
        src: '/photos/pexels-photo-30937418.jpeg'
    },
    {
        id: 6,
        title: 'Visual Strategy',
        desc: 'Developing a cohesive visual language that scales across all your digital and physical platforms.',
        src: '/photos/pexels-photo-34769633.webp'
    },
];

export default function Vision() {
    return (
        <section className={styles.vision}>
            <div className={styles.header}>
                <ScrollReveal>
                    <h2 className={styles.title}>Built Around Your Vision.</h2>
                </ScrollReveal>
                <ScrollReveal delay={0.1}>
                    <p className={styles.subtitle}>
                        We don&apos;t just take photos; we construct visual realities.
                        From the initial moodboard to the final retouch, every step is curated to amplify your story.
                    </p>
                </ScrollReveal>
            </div>

            <div className={styles.grid}>
                {visionItems.map((item, i) => (
                    <ScrollReveal key={item.id} delay={i * 0.1}>
                        <div className={styles.card}>
                            <div className={styles.cardIndex}>0{i + 1}</div>
                            <Image
                                src={item.src}
                                alt={item.title}
                                fill
                                className={styles.image}
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                            <div className={styles.overlay}>
                                <h3 className={styles.cardTitle}>{item.title}</h3>
                                <p className={styles.cardDesc}>{item.desc}</p>
                            </div>
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
}
