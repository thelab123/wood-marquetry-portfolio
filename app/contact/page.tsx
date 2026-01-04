import Navigation from '@/components/Navigation/Navigation';
import ContactForm from '@/components/ContactForm/ContactForm';
import Footer from '@/components/Footer/Footer';
import styles from './page.module.css';

export default function ContactPage() {
    return (
        <>
            <Navigation />

            <main className={styles.main}>
                <section className={styles.header}>
                    <h1>Get in Touch</h1>
                    <p>Have a question or interested in commissioning a piece? I'd love to hear from you.</p>
                </section>

                <section className={styles.formSection}>
                    <div className="container">
                        <div className={styles.formWrapper}>
                            <ContactForm />
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
