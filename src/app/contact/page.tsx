"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import styles from "./contact.module.css";

export default function Contact() {
    return (
        <main>
            <Navbar />
            <div className={styles.container}>
                <div className={styles.leftCol}>
                    <ScrollReveal>
                        <h1 className={styles.title}>Get In Touch</h1>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className={styles.infoBlock}>
                            <span className={styles.label}>Email</span>
                            <a href="mailto:hello@thesnapbook.studio" className={styles.value}>hello@thesnapbook.studio</a>
                        </div>

                        <div className={styles.infoBlock}>
                            <span className={styles.label}>Phone</span>
                            <span className={styles.value}>+33 (0)1 42 55 90 00</span>
                        </div>

                        <div className={styles.infoBlock}>
                            <span className={styles.label}>Studio</span>
                            <span className={styles.value}>
                                18 Rue de la Fontaine<br />
                                75011 Paris, France
                            </span>
                        </div>
                    </ScrollReveal>
                </div>

                <div className={styles.rightCol}>
                    <ScrollReveal delay={0.3}>
                        <form className={styles.form}>
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Name</label>
                                <input type="text" className={styles.input} placeholder="Your name" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Email</label>
                                <input type="email" className={styles.input} placeholder="Your email" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Subject</label>
                                <input type="text" className={styles.input} placeholder="Project Inquiry" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Message</label>
                                <textarea className={styles.textarea} rows={6} placeholder="Tell us about your project..."></textarea>
                            </div>
                            <button type="submit" className={styles.submitBtn}>Send Message</button>
                        </form>
                    </ScrollReveal>
                </div>
            </div>
            <Footer />
        </main>
    );
}
