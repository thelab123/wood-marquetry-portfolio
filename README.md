# Wood Marquetry Portfolio Website

A modern, minimal portfolio website built with Next.js to showcase wood marquetry art pieces.

## Features

- 🎨 **Minimal Dark Design** - Pure black background with elegant typography
- 🌊 **Subtle Wavy Animation** - Mouse-driven canvas effects on hero section
- 🖼️ **Gallery with Filtering** - Category-based filtering for art pieces
- 📱 **Fully Responsive** - Optimized for all screen sizes
- 📧 **Contact Form** - Integrated contact form with API route
- 🛍️ **Commission Info** - Detailed information about custom orders
- ⚡ **Next.js 15** - Built with the latest Next.js for optimal performance

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── gallery/           # Gallery page
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── blog/              # Blog page
│   ├── order/             # Order/commissions page
│   └── api/               # API routes
├── components/            # Reusable React components
│   ├── Navigation/        # Site navigation
│   ├── WavyHero/          # Hero with wavy animation
│   ├── GalleryGrid/       # Gallery grid with filtering
│   ├── ProjectCard/       # Individual project cards
│   ├── ContactForm/       # Contact form
│   └── Footer/            # Site footer
├── styles/                # Global CSS
├── public/                # Static assets
│   └── images/            # Image files
└── content/               # Content files (for future MDX integration)
    ├── projects/          # Project descriptions
    └── blog/              # Blog posts

```

## Adding New Projects

To add a new art piece to your gallery:

1. Add images to `public/images/`
2. Update the projects array in `app/gallery/page.tsx` or `app/page.tsx` (for featured projects)
3. Include: slug, title, image path, and category

Example:
```typescript
{
  slug: 'my-new-piece',
  title: 'My New Piece',
  image: '/images/my-new-piece.jpg',
  category: 'Nature',
}
```

## Customization

### Colors
Edit `styles/globals.css` to change the color scheme. Key variables:
- `--color-bg`: Background color
- `--color-text-primary`: Primary text color
- `--color-accent`: Accent/button color

### Typography
The site uses Inter font from Google Fonts. Change this in `app/layout.tsx`.

### Content
- Update site title and description in `app/layout.tsx`
- Edit page content in respective page files in `app/`
- Modify footer content in `components/Footer/Footer.tsx`

## Deployment

### Vercel (Recommended - Free)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy
5. Connect your custom domain in Vercel settings

### Other Platforms

This Next.js app can also be deployed to:
- Netlify
- Azure Static Web Apps
- AWS Amplify
- Any Node.js hosting

## Contact Form Setup

The contact form currently logs submissions to the console. To enable email functionality:

1. Sign up for a service like [Resend](https://resend.com) (free tier available)
2. Install the package: `npm install resend`
3. Update `app/api/contact/route.ts` with your email logic

## Future Enhancements

- Implement MDX for blog posts and project details
- Add image lightbox/zoom functionality
- Implement actual email sending for contact form
- Add SEO optimization with metadata
- Integrate analytics

## Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **CSS Modules** - Scoped styling
- **Canvas API** - Wavy animation effect

## License

This project is for portfolio use. Feel free to customize for your own needs!
