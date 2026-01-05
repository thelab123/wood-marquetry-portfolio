import Navigation from '@/components/Navigation/Navigation';

import styles from './page.module.css';

export default function AboutPage() {
    return (
        <>
            <Navigation />

            <main className={styles.main}>
                <section className={styles.hero}>
                    <h1>About</h1>
                </section>

                <section className={styles.content}>
                    <div className="container-narrow">
                        <div className={styles.section}>
                            <h2>The Art of Wood Marquetry</h2>
                            <p>
                                Wood marquetry is the art of creating images and patterns by assembling pieces of
                                veneer from different wood species. Each piece is carefully selected for its unique
                                color, grain pattern, and character, coming together like a wooden mosaic to create
                                stunning visual compositions.
                            </p>
                            <p>
                                My journey with marquetry began with a deep appreciation for the natural beauty of
                                wood. Every tree species has its own personality - from the rich darkness of walnut
                                to the warm honey tones of maple, from the striking grain of mahogany to the subtle
                                elegance of cherry. These natural variations become my palette.
                            </p>
                        </div>

                        <div className={styles.section}>
                            <h2>My Process</h2>
                            <p>
                                Each marquetry piece begins with a design vision. I carefully select wood veneers
                                that complement the composition, considering not just color but also grain direction
                                and natural figuring. The veneers are precisely cut using specialized tools, then
                                assembled piece by piece like a complex puzzle.
                            </p>
                            <p>
                                The process is meditative and requires patience. A single piece can contain hundreds
                                of individual components, each contributing to the final image. The result is a
                                unique artwork where no two pieces are exactly alike, thanks to the natural variations
                                in the wood.
                            </p>
                        </div>

                        <div className={styles.section}>
                            <h2>Philosophy</h2>
                            <p>
                                I believe in letting the wood speak for itself. Rather than fighting against the
                                natural characteristics of each species, I work with them, allowing the grain and
                                color variations to enhance the artistic vision. This creates pieces that are both
                                precisely crafted and organically beautiful.
                            </p>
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
