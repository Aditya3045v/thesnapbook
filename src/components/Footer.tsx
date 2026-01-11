"use client";

import Link from 'next/link';
import { ScrollReveal } from './ui/ScrollReveal';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <ScrollReveal width="100%">
                <div className={styles.mainLinks}>
                    <Link href="/work" className={styles.mainLinkItem}>
                        <span>Work,</span>
                    </Link>
                    <Link href="/about" className={styles.mainLinkItem}>
                        <span>About,</span>
                    </Link>
                    <Link href="/label" className={styles.mainLinkItem}>
                        <span>Label,</span>
                    </Link>
                    <Link href="/contact" className={styles.mainLinkItem}>
                        <span>Contact</span>
                    </Link>
                </div>
            </ScrollReveal>

            <ScrollReveal width="100%" delay={0.1}>
                <div className={styles.socialRow}>
                    <span className={styles.socialLabel}>Follow us</span>
                    <Link href="#" className={styles.socialLink}>LinkedIn,</Link>
                    <Link href="#" className={styles.socialLink}>Instagram,</Link>
                    <Link href="#" className={styles.socialLink}>X (Twitter)</Link>
                </div>
            </ScrollReveal>

            <ScrollReveal width="100%" delay={0.2}>
                <div className={styles.footerBottom}>
                    <span>Creative direction, art direction, photography, design, development</span>
                    <span>TheSnapbook&copy;{new Date().getFullYear()}</span>
                </div>
            </ScrollReveal>
        </footer>
    );
}
