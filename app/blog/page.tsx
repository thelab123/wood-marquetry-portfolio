import Navigation from '@/components/Navigation/Navigation';
import Footer from '@/components/Footer/Footer';
import styles from './page.module.css';

export default function BlogPage() {
    return (
        <>
            <Navigation />

            <main className={styles.main}>
                <section className={styles.header}>
                    <h1>Blog</h1>
                    <p>Thoughts on wood marquetry, the creative process, and upcoming projects.</p>
                </section>

                <section className={styles.content}>
                    <div className="container-narrow">
                        <p className={styles.comingSoon}>
                            Blog posts coming soon! In the meantime, follow my creative journey through
                            the gallery and feel free to reach out with any questions.
                        </p>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
