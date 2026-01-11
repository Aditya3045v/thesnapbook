"use client";

import Image from "next/image";
import { ScrollReveal } from "./ui/ScrollReveal";
import styles from "./Brands.module.css";

const logoColumns = [
    [
        "https://cdn.prod.website-files.com/67c5f9aae9b7b8aa25646eb9/67e21aa3928a26944bfca975_Backlgiht-Vice-framed.svg",
        "https://cdn.prod.website-files.com/67c5f9aae9b7b8aa25646eb9/67e21aa22cab5d9d7cf60b1e_Backlgiht-HarvardBusiness-framed.svg",
        "https://cdn.prod.website-files.com/67c5f9aae9b7b8aa25646eb9/67e5fa729bc074db804887ed_Backlgiht-aljazeera-framed.svg"
    ],
    [
        "https://cdn.prod.website-files.com/67c5f9aae9b7b8aa25646eb9/67e21aa2f27595a128b6ae3c_Backlgiht-Marvel-framed.svg",
        "https://cdn.prod.website-files.com/67c5f9aae9b7b8aa25646eb9/67e21aa29d337a3109605fa4_Backlgiht-Google-framed.svg",
        "https://cdn.prod.website-files.com/67c5f9aae9b7b8aa25646eb9/67e5fa72fb63c4ac4a4732e8_Backlgiht-Complex-framed.svg"
    ],
    [
        "https://cdn.prod.website-files.com/67c5f9aae9b7b8aa25646eb9/67e21aa38f6558cc5a1e17c1_Backlgiht-NBCSports-framed.svg",
        "https://cdn.prod.website-files.com/67c5f9aae9b7b8aa25646eb9/6846f9c9329e57185e81b9f8_Backlgiht-MGM-framed.webp",
        "https://cdn.prod.website-files.com/67c5f9aae9b7b8aa25646eb9/67e5fa7286ac8d0fa960928d_Backlgiht-Universal-framed.svg"
    ],
    [
        "https://cdn.prod.website-files.com/67c5f9aae9b7b8aa25646eb9/67e21aa525b3512b0dd0530a_Backlgiht-NowThis-framed.svg",
        "https://cdn.prod.website-files.com/67c5f9aae9b7b8aa25646eb9/67e21aa2928a26944bfca916_Backlgiht-76-framed.svg",
        "https://cdn.prod.website-files.com/67c5f9aae9b7b8aa25646eb9/67e5fa723f008cb92c2b367d_Backlgiht-Salesforce-framed.svg"
    ]
];

export default function Brands() {
    return (
        <section className={styles.section}>
            <ScrollReveal>
                <div className={styles.textContent}>
                    <h2 className={styles.heading}>
                        When you modernize your media, you transform your business.
                    </h2>
                    <p className={styles.body}>
                        Organizations that partner with TheSnapbook Studio understand this, giving them a distinct competitive advantage — their teams aren&apos;t just more productive, they deliver more impactful work and have more fun in the process.
                    </p>
                </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} width="100%">
                <div className={styles.logoGrid}>
                    {logoColumns.map((col, colIndex) => (
                        <div key={colIndex} className={styles.logoCol}>
                            {col.map((logo, logoIndex) => (
                                <div key={logoIndex} className={styles.logoItem}>
                                    <Image
                                        src={logo}
                                        alt="Brand Logo"
                                        fill
                                        className={styles.logoImg}
                                        unoptimized // Safety in case config change needs restart
                                    />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </ScrollReveal>
        </section>
    );
}
