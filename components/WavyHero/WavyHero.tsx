'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './WavyHero.module.css';

interface WavyHeroProps {
    title: string;
    subtitle?: string;
}

export default function WavyHero({ title, subtitle }: WavyHeroProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Mouse position
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };
        window.addEventListener('mousemove', handleMouseMove);

        // Wave parameters - MUCH MORE PRONOUNCED
        let time = 0;
        const waveCount = 8; // More waves for richer effect

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            time += 0.011; // Slower, more elegant animation (27% slower)

            // Draw VERY PRONOUNCED waves like Antigravity
            for (let i = 0; i < waveCount; i++) {
                ctx.beginPath();

                const yOffset = canvas.height * (0.15 + i * 0.1);
                // MUCH larger amplitude - 4-5x the original
                const baseAmplitude = 150;
                const mouseInfluence = (mouseY / canvas.height) * 100;
                const amplitude = baseAmplitude + mouseInfluence;

                const frequency = 0.0015 + (mouseX / canvas.width) * 0.002;
                const phase = time + i * 0.3;

                for (let x = 0; x < canvas.width; x += 2) { // Step by 2 for performance
                    // Multiple overlapping sine waves for complexity
                    const wave1 = Math.sin(x * frequency + phase) * amplitude;
                    const wave2 = Math.sin(x * frequency * 1.5 - phase * 0.5) * (amplitude * 0.6);
                    const wave3 = Math.sin(x * frequency * 0.5 + phase * 1.5) * (amplitude * 0.4);
                    const y = yOffset + wave1 + wave2 + wave3;

                    if (x === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                }

                // More visible opacity
                ctx.strokeStyle = `rgba(255, 255, 255, ${0.08 + i * 0.02})`;
                ctx.lineWidth = 3;
                ctx.stroke();
            }

            requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <section className={styles.hero}>
            {/* Smoke Video Background */}
            <video
                className={styles.smokeVideo}
                autoPlay
                loop
                muted
                playsInline
            >
                <source src="/videos/smoke.mp4" type="video/mp4" />
            </video>

            {/* Wavy Animation Canvas */}
            <canvas ref={canvasRef} className={styles.canvas} />

            {/* Content */}
            <div className={styles.content}>
                <h1 className={styles.title}>{title}</h1>
                {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                <div className={styles.logoContainer}>
                    <Image
                        src="/images/logo.png"
                        alt="Fine Persian Woodworking Logo"
                        width={250}
                        height={250}
                        priority
                        className={styles.logo}
                    />
                </div>

                <div className={styles.ctaContainer}>
                    <a href="/gallery" className={styles.neumorphicBtn}>
                        Galleria
                    </a>
                </div>
            </div>
        </section>
    );
}
