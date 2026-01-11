"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import styles from "./label.module.css";

const plans = [
    {
        name: "Essential",
        price: "$500",
        features: ["2 Hour Session", "1 Location", "20 Edited Photos", "Online Gallery"]
    },
    {
        name: "Professional",
        price: "$950",
        features: ["Half-day Session", "2 Locations", "50 Edited Photos", "Online Gallery", "2 Retouched Prints", "Commercial License"]
    },
    {
        name: "Premium",
        price: "$1800",
        features: ["Full Day Coverage", "Unlimited Locations", "100+ Edited Photos", "Private App Gallery", "Photo Book", "Director's Cut Video"]
    }
];

export default function Label() {
    return (
        <main>
            <Navbar />
            <div className={styles.container}>
                <ScrollReveal width="100%">
                    <div className={styles.heading}>
                        <h1 className={styles.title}>The Label</h1>
                        <p className={styles.subtitle}>
                            Transparent packages for those who demand excellence.
                            Choose the plan that fits your vision.
                        </p>
                    </div>
                </ScrollReveal>

                <div className={styles.cardGrid}>
                    {plans.map((plan, i) => (
                        <ScrollReveal key={plan.name} delay={i * 0.1} className={styles.cardWrapper} width="100%">
                            <div className={styles.card}>
                                <h3 className={styles.planName}>{plan.name}</h3>
                                <div className={styles.price}>{plan.price}</div>
                                <ul className={styles.features}>
                                    {plan.features.map(f => <li key={f}>{f}</li>)}
                                </ul>
                                <Link href="/contact" className={styles.bookBtn}>
                                    Reserve Now →
                                </Link>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
