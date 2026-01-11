"use client";

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const yImg = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const opacityImg = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section className={styles.hero} ref={containerRef}>
            <div className={styles.heroContent}>
                <motion.h1
                    className={styles.mainHeadline}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "circOut" }}
                >
                    Capturing<br />
                    The Unseen<br />
                    Essence.
                </motion.h1>

                <motion.p
                    className={styles.subHeadline}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    TheSnapbook Studio is a multidisciplinary creative practice, specializing in visual storytelling, art direction, and digital experiences.
                </motion.p>
            </div>

            <motion.div
                className={styles.imageContainer}
                style={{ y: yImg, opacity: opacityImg }}
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                animate={{ clipPath: 'inset(0% 0 0 0)' }}
                transition={{ duration: 1, ease: 'easeInOut' }}
            >
                <Image
                    src="/photos/pexels-photo-35579435.webp" // High fashion abstract
                    alt="Abstract Fashion"
                    fill
                    className={styles.heroImage}
                    priority
                    sizes="(max-width: 768px) 100vw, 40vw"
                />
            </motion.div>

            <motion.div
                className={styles.scrollIndicator}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <span>Scroll</span>
                <div className={styles.line}></div>
            </motion.div>
        </section>
    );
}
