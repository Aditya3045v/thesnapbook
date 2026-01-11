"use client";
import { ScrollReveal } from './ui/ScrollReveal';
import styles from './Timeline.module.css';

export default function Timeline() {
    return (
        <section className={styles.timeline}>
            <ScrollReveal className={`${styles.item} ${styles.red}`} width="100%">
                <div className={styles.inner}>
                    <div className={styles.icon}>×</div>
                    <div className={styles.year}>2022</div>
                    <div className={styles.label}>Inception</div>
                </div>
            </ScrollReveal>

            <ScrollReveal className={`${styles.item} ${styles.black}`} width="100%" delay={0.2}>
                <div className={styles.inner}>
                    <div className={styles.year}>2023</div>
                    <div className={styles.label}>Growth</div>
                </div>
            </ScrollReveal>

            <ScrollReveal className={`${styles.item} ${styles.red}`} width="100%" delay={0.4}>
                <div className={styles.inner}>
                    <div className={styles.year}>2024</div>
                    <div className={styles.label}>Global</div>
                </div>
            </ScrollReveal>
        </section>
    );
}
