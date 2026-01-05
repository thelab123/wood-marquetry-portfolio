import Navigation from '@/components/Navigation/Navigation';
import ContactForm from '@/components/ContactForm/ContactForm';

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
