'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation/Navigation';

import ImageLightbox from '@/components/ImageLightbox/ImageLightbox';
import Image from 'next/image';
import styles from './page.module.css';

const allProjects = [
    {
        slug: 'infinity',
        title: 'Infinity',
        image: '/images/marquetry-1.jpg',
        description: 'A sacred geometric mandala representing the eternal cycle of creation and consciousness. Multiple layers of intricate patterns radiate from the center, each crafted from carefully selected wood veneers. This piece invites meditation and contemplation of the infinite.',
    },
    {
        slug: 'vision',
        title: 'Vision',
        image: '/images/marquetry-2.jpg',
        description: 'An all-seeing eye captured in wood, blending mysticism with natural beauty. The radiating patterns symbolize enlightenment and awareness expanding outward. Each grain tells its own story while contributing to the greater whole.',
    },
    {
        slug: 'bloom',
        title: 'Bloom',
        image: '/images/marquetry-3.jpg',
        description: 'Nature awakens in this delicate portrayal of organic growth. Petals unfold in gentle harmony, each wood species chosen to capture light and shadow. A celebration of natural elegance frozen in time.',
    },
    {
        slug: 'transcend',
        title: 'Transcend',
        image: '/images/marquetry-4.jpg',
        description: 'Spiritual geometry meets earthly materials in this transcendent mandala. Concentric circles guide the eye inward toward enlightenment. The precision required reflects the discipline of the craft and the mind.',
    },
    {
        slug: 'radiance',
        title: 'Radiance',
        image: '/images/marquetry-5.jpg',
        description: 'Energy bursts forth in waves of natural wood tones. The dynamic composition suggests movement frozen at the perfect moment. Light appears to emanate from within the wood itself.',
    },
    {
        slug: 'roots',
        title: 'Roots',
        image: '/images/marquetry-6.jpg',
        description: 'A tree of life connecting earth and sky through intricate wooden branches. Each leaf and root carefully placed to create organic flow. This piece honors the source material and the trees that gave it life.',
    },
    {
        slug: 'harmony',
        title: 'Harmony',
        image: '/images/marquetry-7.jpg',
        description: 'Elegant design meets musical form in this celebration of artistic expression. The refined curves suggest both visual and auditory beauty in perfect balance. Wood becomes instrument becomes art.',
    },
    {
        slug: 'phoenix',
        title: 'Phoenix',
        image: '/images/marquetry-8.jpg',
        description: 'Intricate Persian-inspired artistry brings mythical creatures to life. A phoenix and dragon dance among flowering branches on a rich blue field. Hundreds of individual pieces create this stunning narrative of rebirth and power.',
    },
    {
        slug: 'ascend',
        title: 'Ascend',
        image: '/images/marquetry-9.jpg',
        description: 'A majestic bird rises with wings spread wide against the azure sky. Each feather meticulously crafted to capture movement and grace in flight. The piece embodies freedom and aspiration.',
    },
    {
        slug: 'essence',
        title: 'Essence',
        image: '/images/marquetry-10.jpg',
        description: 'Pure form distilled to its essential elements. Minimalist design showcases the inherent beauty of the wood grain itself. Less becomes more in this meditation on simplicity and elegance.',
    },
];

export default function GalleryPage() {
    const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

    return (
        <>
            <Navigation />

            <main className={styles.main}>
                <section className={styles.header}>
                    <h1>Gallery</h1>
                    <p>Each piece tells its own story through the natural beauty of wood.</p>
                </section>

                <section className={styles.gallery}>
                    {allProjects.map((project, index) => (
                        <div
                            key={project.slug}
                            className={styles.projectRow}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div
                                className={styles.imageContainer}
                                onClick={() => setLightboxImage({ src: project.image, alt: project.title })}
                            >
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    width={800}
                                    height={600}
                                    className={styles.projectImage}
                                    quality={90}
                                />
                            </div>

                            <div className={styles.projectInfo}>
                                <h2 className={styles.projectTitle}>{project.title}</h2>
                                <p className={styles.projectDescription}>{project.description}</p>
                            </div>
                        </div>
                    ))}
                </section>
            </main>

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

            {
                lightboxImage && (
                    <ImageLightbox
                        src={lightboxImage.src}
                        alt={lightboxImage.alt}
                        onClose={() => setLightboxImage(null)}
                    />
                )
            }
        </>
    );
}
