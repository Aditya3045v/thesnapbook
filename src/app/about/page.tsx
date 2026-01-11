"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Stories from "@/components/Stories";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import styles from "./about.module.css";

// Using real high-quality placeholders for team
const team = [
    { name: "Alex Morgan", role: "Creative Director", img: "/photos/pexels-photo-2587176.webp" },
    { name: "Sarah Lin", role: "Lead Photographer", img: "/photos/pexels-photo-13729108.jpeg" },
    { name: "David Chen", role: "Cinematographer", img: "/photos/pexels-photo-3989394.jpeg" },
];

export default function About() {
    return (
        <main>
            <Navbar />
            <div className={styles.container}>
                {/* Intro Section */}
                <section className={styles.introSection}>
                    <div className={styles.introText}>
                        <ScrollReveal>
                            <h1 className={styles.introTitle}>We Curate<br />The Aesthetic.</h1>
                            <p>
                                We don&apos;t just capture images; we build visual worlds that resonate with emotion and style.
                            </p>
                            <p>
                                Based in the heart of the creative district, our team brings together expertise in fashion, architecture, and digital art. We believe that every brand, person, and moment has a unique visual signature waiting to be discovered.
                            </p>
                        </ScrollReveal>
                    </div>
                    <ScrollReveal delay={0.2} className={styles.introImageWrapper}>
                        <Image
                            src="/photos/pexels-photo-30937418.jpeg"
                            alt="Studio environment"
                            fill
                            className={styles.introImage}
                            priority
                        />
                    </ScrollReveal>
                </section>

                {/* Statistics */}
                <section className={styles.statsSection}>
                    {[
                        { num: "01", label: "Studio Locations" },
                        { num: "50+", label: "International Awards" },
                        { num: "200+", label: "Campaigns" },
                        { num: "5yr", label: "Industry Legacy" }
                    ].map((stat, i) => (
                        <ScrollReveal key={i} delay={i * 0.1} className={styles.statBlock}>
                            <div className={styles.statNumber}>{stat.num}</div>
                            <div className={styles.statLabel}>{stat.label}</div>
                        </ScrollReveal>
                    ))}
                </section>

                {/* Stories / Projects Section */}
                <Stories />

                {/* Team Section */}
                <section className={styles.teamSection}>
                    <div style={{ maxWidth: 1400, margin: '0 auto' }}>
                        <ScrollReveal>
                            <h2 className={styles.sectionHeader}>The Visionaries</h2>
                        </ScrollReveal>
                        <div className={styles.teamGrid}>
                            {team.map((member, i) => (
                                <ScrollReveal key={i} delay={i * 0.1}>
                                    <div className={styles.teamMember}>
                                        <div className={styles.memberImageWrapper}>
                                            <Image
                                                src={member.img}
                                                alt={member.name}
                                                fill
                                                className={styles.memberImage}
                                                sizes="(max-width: 768px) 80vw, 33vw"
                                            />
                                        </div>
                                        <div className={styles.textWrapper}>
                                            <h3 className={styles.memberName}>{member.name}</h3>
                                            <span className={styles.memberRole}>{member.role}</span>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </main>
    );
}
