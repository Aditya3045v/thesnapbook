"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ScrollReveal } from './ui/ScrollReveal';
import styles from './Reflection.module.css';

// Using local photos for better quality
const images = [
    '/photos/pexels-photo-30937418.jpeg',
    '/photos/pexels-photo-13729108.jpeg',
    '/photos/pexels-photo-35579435.webp',
    '/photos/pexels-photo-19049367.webp',
    '/photos/pexels-photo-15647646.jpeg',
    '/photos/pexels-photo-34769633.webp',
    '/photos/pexels-photo-16249331.jpeg',
    '/photos/pexels-photo-17686836.jpeg',
];

export default function Reflection() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const rotateDiff = useTransform(scrollYProgress, [0, 1], [0, 60]);
    const radius = 300; // Increased radius for better spacing

    return (
        <section className={styles.reflection} ref={containerRef}>
            <div className={styles.centerText}>
                <ScrollReveal>
                    <h2>Every frame,<br />a reflection</h2>
                </ScrollReveal>
                <ScrollReveal delay={0.2} className={styles.buttonWrapper}>
                    <Link href="/work" className={styles.button}>
                        See More
                    </Link>
                </ScrollReveal>
            </div>

            <motion.div
                className={styles.circleWrapper}
                style={{ rotate: rotateDiff }}
            >
                {images.map((src, i) => {
                    const angle = (i * 360) / images.length;
                    // Random rotation for the image itself to look organic
                    const randRotate = (i % 2 === 0 ? 8 : -8) + (i * 1.5);

                    return (
                        <motion.div
                            key={i}
                            className={styles.item}
                            style={{
                                transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`
                            }}
                            whileHover={{ scale: 1.15, zIndex: 20 }}
                        >
                            <Image
                                src={src}
                                alt="Gallery item"
                                width={200}
                                height={200}
                                className={styles.image}
                                style={{
                                    transform: `rotate(${randRotate}deg)`
                                }}
                            />
                        </motion.div>
                    );
                })}
            </motion.div>
        </section>
    );
}
