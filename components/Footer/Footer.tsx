import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.section}>
                        <h3>Wood Marquetry</h3>
                        <p>Creating art through the natural beauty of wood.</p>
                    </div>

                    <div className={styles.section}>
                        <h4>Navigation</h4>
                        <nav className={styles.nav}>
                            <Link href="/gallery">Gallery</Link>
                            <Link href="/about">About</Link>
                            <Link href="/blog">Blog</Link>
                            <Link href="/contact">Contact</Link>
                            <Link href="/order">Order</Link>
                        </nav>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>&copy; {new Date().getFullYear()} Wood Marquetry Portfolio. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
