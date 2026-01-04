import WavyHero from '@/components/WavyHero/WavyHero';
import Navigation from '@/components/Navigation/Navigation';
import Footer from '@/components/Footer/Footer';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
    return (
        <>
            <Navigation />

            <WavyHero
                title="Wood Marquetry Art"
                subtitle="Where natural wood meets artistic vision"
            />

            <section className={styles.about}>
                <div className={styles.aboutContent}>
                    <h2>Crafted by Hand</h2>
                    <p>
                        Each piece is a meditation on patience, precision, and the inherent beauty of wood.
                        Through the ancient art of marquetry, natural veneers become windows into imagination.
                    </p>
                    <Link href="/gallery" className={styles.cta}>
                        View Gallery
                    </Link>
                </div>
            </section>

            <Footer />
        </>
    );
}
