import type { Metadata } from 'next';
import { Italiana, Outfit } from 'next/font/google';
import '@/styles/globals.css';

const italiana = Italiana({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-italiana',
    weight: ['400'],
});

const outfit = Outfit({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-outfit',
    weight: ['300', '400', '500', '600'],
});

export const metadata: Metadata = {
    title: 'Fine Persian Woodworking - Marquetry Portfolio',
    description: 'Showcasing exquisite Persian wood marquetry art pieces - where natural wood meets artistic vision',
    keywords: ['wood marquetry', 'Persian woodworking', 'art', 'fine art', 'custom commissions'],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${italiana.variable} ${outfit.variable}`}>
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            </head>
            <body>
                {children}
            </body>
        </html>
    );
}
