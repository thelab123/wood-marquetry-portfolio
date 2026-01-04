'use client';

import { useState } from 'react';
import ProjectCard from '@/components/ProjectCard/ProjectCard';
import styles from './GalleryGrid.module.css';

interface Project {
    slug: string;
    title: string;
    image: string;
    category?: string;
}

interface GalleryGridProps {
    projects: Project[];
    categories?: string[];
}

export default function GalleryGrid({ projects, categories = [] }: GalleryGridProps) {
    const [activeCategory, setActiveCategory] = useState<string>('all');

    const filteredProjects = activeCategory === 'all'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <div className={styles.container}>
            {categories.length > 0 && (
                <div className={styles.filters}>
                    <button
                        className={activeCategory === 'all' ? styles.active : ''}
                        onClick={() => setActiveCategory('all')}
                    >
                        All
                    </button>
                    {categories.map(category => (
                        <button
                            key={category}
                            className={activeCategory === category ? styles.active : ''}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            )}

            <div className={styles.grid}>
                {filteredProjects.map(project => (
                    <ProjectCard key={project.slug} {...project} />
                ))}
            </div>
        </div>
    );
}
