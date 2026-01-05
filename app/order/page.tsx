import Navigation from '@/components/Navigation/Navigation';

import styles from './page.module.css';

export default function OrderPage() {
    return (
        <>
            <Navigation />

            <main className={styles.main}>
                <section className={styles.header}>
                    <h1>Commission a Piece</h1>
                    <p>Interested in a custom wood marquetry artwork? Let's create something unique together.</p>
                </section>

                <section className={styles.content}>
                    <div className="container-narrow">
                        <div className={styles.section}>
                            <h2>Custom Commissions</h2>
                            <p>
                                Each commissioned piece is a collaboration between artist and patron. I work with
                                you to understand your vision, space, and aesthetic preferences to create a truly
                                personal work of art.
                            </p>
                        </div>

                        <div className={styles.section}>
                            <h3>The Process</h3>
                            <ol className={styles.processList}>
                                <li>
                                    <strong>Initial Consultation</strong> - We discuss your ideas, preferred subject
                                    matter, size requirements, and timeline.
                                </li>
                                <li>
                                    <strong>Design Proposal</strong> - I create sketches and select wood species that
                                    will bring your vision to life.
                                </li>
                                <li>
                                    <strong>Approval & Deposit</strong> - Once you approve the design, a 50% deposit
                                    secures your commission slot.
                                </li>
                                <li>
                                    <strong>Creation</strong> - I carefully craft your piece, typically taking 4-8 weeks
                                    depending on complexity.
                                </li>
                                <li>
                                    <strong>Delivery</strong> - Your finished artwork is delivered ready to display.
                                </li>
                            </ol>
                        </div>

                        <div className={styles.section}>
                            <h3>Pricing</h3>
                            <p>
                                Pricing varies based on size, complexity, and wood species selected. As a general guide:
                            </p>
                            <ul className={styles.pricingList}>
                                <li>Small pieces (12" x 16"): Starting at $1,500</li>
                                <li>Medium pieces (18" x 24"): Starting at $3,500</li>
                                <li>Large pieces (24" x 36"+): Starting at $6,000</li>
                            </ul>
                            <p className={styles.note}>
                                *Prices are estimates and will be confirmed during our consultation based on your
                                specific requirements.
                            </p>
                        </div>

                        <div className={styles.cta}>
                            <h3>Ready to Start?</h3>
                            <p>Contact me to discuss your custom commission and begin creating your unique piece.</p>
                            <a href="/contact" className={styles.button}>
                                Get in Touch
                            </a>
                        </div>
                    </div>
                </section>


            </main >

            <div style={{
                position: 'fixed',
                bottom: '1rem',
                left: 0,
                width: '100%',
                textAlign: 'center',
                fontFamily: 'var(--font-outfit), sans-serif',
                fontSize: 'var(--font-size-xs)',
                color: 'var(--color-text-secondary)',
                opacity: 0.6,
                zIndex: 10,
                pointerEvents: 'none'
            }}>
                © 2026 Fine Persian Woodworking. Designed by Ali Nazem.
            </div>
        </>
    );
}
