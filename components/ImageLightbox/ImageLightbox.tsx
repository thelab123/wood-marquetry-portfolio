'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import styles from './ImageLightbox.module.css';

interface ImageLightboxProps {
    src: string;
    alt: string;
    onClose: () => void;
}

export default function ImageLightbox({ src, alt, onClose }: ImageLightboxProps) {
    useEffect(() => {
        // Prevent scroll when lightbox is open
        document.body.style.overflow = 'hidden';

        // Close on Escape key
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEscape);

        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleEscape);
        };
    }, [onClose]);

    return (
        <div className={styles.lightbox} onClick={onClose}>
            <button className={styles.close} onClick={onClose} aria-label="Close">
                ×
            </button>

            <div className={styles.imageWrapper} onClick={(e) => e.stopPropagation()}>
                <Image
                    src={src}
                    alt={alt}
                    width={1920}
                    height={1080}
                    className={styles.image}
                    quality={100}
                />
            </div>
        </div>
    );
}
