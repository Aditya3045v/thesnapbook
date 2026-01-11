"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import styles from "./work.module.css";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const works = [
    // Original best items
    { id: 101, category: "Portrait", src: "/photos/pexels-photo-30937418.jpeg", title: "Silent Gaze" },
    { id: 102, category: "Fashion", src: "/photos/pexels-photo-13729108.jpeg", title: "Vogue Red" },
    { id: 103, category: "Artistic", src: "/photos/pexels-photo-35579435.webp", title: "Abstract Flow" },
    { id: 104, category: "Portrait", src: "/photos/pexels-photo-19049367.webp", title: "Monochrome Study" },
    { id: 105, category: "Fashion", src: "/photos/pexels-photo-15647646.jpeg", title: "Street Couture" },
    { id: 106, category: "Artistic", src: "/photos/pexels-photo-34769633.webp", title: "Urban Distortion" },
    // Adding more from the folder
    { id: 107, category: "Portrait", src: "/photos/pexels-photo-16249331.jpeg", title: "Candid Emotion" },
    { id: 108, category: "Fashion", src: "/photos/pexels-photo-2794868.webp", title: "High Contrast" },
    { id: 109, category: "Artistic", src: "/photos/pexels-photo-17686836.jpeg", title: "Color Theory" },
    { id: 110, category: "Portrait", src: "/photos/pexels-photo-3989394.jpeg", title: "Shadow Profile" },
    { id: 111, category: "Fashion", src: "/photos/pexels-photo-2587176.webp", title: "Modern Muse" },
    { id: 112, category: "Artistic", src: "/photos/pexels-photo-11028230.jpeg", title: "Texture & Form" },
    { id: 113, category: "Portrait", src: "/photos/pexels-photo-7674327.webp", title: "Natural Light" },
];

export default function Work() {
    const [filter, setFilter] = useState("All");

    const filteredWorks = filter === "All"
        ? works
        : works.filter(w => w.category === filter);

    return (
        <main>
            <Navbar />
            <div className={styles.container}>
                <ScrollReveal width="100%">
                    <div className={styles.header}>
                        <h1 className={styles.title}>Selected Works</h1>
                        <div className={styles.filter}>
                            {["All", "Portrait", "Fashion", "Artistic"].map(cat => (
                                <button
                                    key={cat}
                                    className={`${styles.filterBtn} ${filter === cat ? styles.active : ''}`}
                                    onClick={() => setFilter(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </ScrollReveal>

                <motion.div
                    className={styles.grid}
                    layout
                >
                    <AnimatePresence mode="popLayout">
                        {filteredWorks.map((work) => (
                            <motion.div
                                layout
                                key={work.id}
                                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                                transition={{
                                    duration: 0.5,
                                    type: "spring",
                                    stiffness: 100,
                                    damping: 15
                                }}
                                className={styles.item}
                            >
                                <div className={styles.imageWrapperInner}>
                                    <Image
                                        src={work.src}
                                        alt={work.title}
                                        fill
                                        className={styles.image}
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                    <div className={styles.overlay}>
                                        <span className={styles.itemTitle}>{work.title}</span>
                                        <span className={styles.itemCategory}>{work.category}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
            <Footer />
        </main>
    );
}
