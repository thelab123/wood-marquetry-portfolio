import WavyHero from '@/components/WavyHero/WavyHero';
import Navigation from '@/components/Navigation/Navigation';
import styles from './page.module.css';

export default function Home() {
    return (
        <>
            <Navigation />

            <WavyHero
                title="Fine Persian Woodworking"
                subtitle="Where natural wood meets artistic vision"
            />

            {/* Main content simplified to just the Hero for now */}

            <div className={styles.copyright}>
                &copy; 2026 Fine Persian Woodworking. Designed by Ali Nazem.
            </div>
        </>
    );
}
