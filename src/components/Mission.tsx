"use client";

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ScrollReveal } from './ui/ScrollReveal';
import styles from './Mission.module.css';

export default function Mission() {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    // Parallax Effects
    const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -50]);
    const textX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

    return (
        <section className={styles.mission} ref={sectionRef}>
            {/* Background Marquee */}
            <motion.div className={styles.bgDecoration} style={{ x: textX }}>
                PASSION PURPOSE VISUALS
            </motion.div>

            <div className={styles.container}>
                <div className={styles.contentCol}>
                    <ScrollReveal>
                        <h2 className={styles.heading}>
                            Dedicated to<br />
                            preserving life&apos;s<br />
                            most meaningful<br />
                            moments.
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <p className={styles.description}>
                            When I&apos;m not behind the lens, you&apos;ll find me exploring new places.
                            The passion for photography is more than just a career for me—it&apos;s
                            a way of life, and I&apos;m thrilled to share it with you, creating absolute
                            timeless masterpieces.
                        </p>
                    </ScrollReveal>
                </div>

                <div className={styles.visualCol}>
                    <motion.div className={styles.imageWrapper1} style={{ y: y1 }}>
                        <Image
                            src="/photos/pexels-photo-15647646.jpeg"
                            alt="Editorial Fashion"
                            fill
                            className={styles.img}
                            sizes="(max-width: 768px) 60vw, 350px"
                        />
                    </motion.div>

                    <motion.div className={styles.imageWrapper2} style={{ y: y2 }}>
                        <Image
                            src="/photos/pexels-photo-2587176.webp"
                            alt="Portrait Shot"
                            fill
                            className={styles.img}
                            sizes="(max-width: 768px) 50vw, 300px"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
