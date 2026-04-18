# Yoga for Beginners Ebook - Next.js Landing Page

A high-converting landing page for a yoga beginners ebook built with Next.js 13+ (App Router), Tailwind CSS, and optimized for SEO, performance, and AdSense compatibility.

## Features

- ✅ Next.js 13+ App Router
- ✅ Tailwind CSS for styling
- ✅ SEO optimized with metadata and OpenGraph tags
- ✅ Responsive design (mobile-first)
- ✅ Fast performance (Lighthouse optimized)
- ✅ AdSense compatible layout
- ✅ Reusable components
- ✅ Blog section with dynamic routes
- ✅ Email capture for ebook download
- ✅ Sitemap and robots.txt ready
- ✅ Image optimization with next/image

## Pages

- `/` - Home page with hero, benefits, about, testimonials, and CTA sections
- `/blog` - Blog listing page
- `/blog/[slug]` - Individual blog post pages
- `/download` - Email capture page for ebook download

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository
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

### Production Build

Create a production build:
```bash
npm run build
```

Start the production server:
```bash
npm run start
```

## Deployment to Vercel

The easiest way to deploy is using the Vercel Platform:

1. Push your code to a GitHub repository
2. Import the project in Vercel
3. Vercel will automatically detect it's a Next.js app and configure the build settings
4. Click "Deploy"

Alternatively, you can deploy using the Vercel CLI:
```bash
npm i -g vercel
vercel
```

## Project Structure

```
demo-1/
├── app/
│   ├── layout.js
│   ├── page.js
│   ├── components/
│   │   ├── header.js
│   │   ├── footer.js
│   │   ├── hero.js
│   │   ├── benefits.js
│   │   ├── about-ebook.js
│   │   ├── testimonials.js
│   │   └── cta-section.js
│   ├── blog/
│   │   ├── page.js
│   │   └── [slug]/
│   │       └── page.js
│   └── download/
│       └── page.js
├── public/
│   └── images/
├── styles/
│   └── globals.css
├── next.config.js
├── package.json
└── README.md
```

## Customization

### Colors

The color scheme uses Tailwind's green palette. To customize, edit the Tailwind configuration in `tailwind.config.js`.

### Content

Update the content in each component file to match your specific ebook and branding.

### Images

Add your own images to the `public/images/` directory and reference them in the components.

### Metadata

Edit the metadata in `app/layout.js` and individual page files to improve SEO.

## Performance Optimization

This project includes several performance optimizations:

- Image optimization with `next/image`
- Code splitting (built into Next.js)
- CSS optimization with Tailwind's JIT compiler
- Font optimization with `next/font`

## AdSense Compliance

The layout follows AdSense policies:
- Clear distinction between content and ads (place AdSense components in designated areas)
- No deceptive implementation
- Sufficient spacing between content and ads
- No misleading headers or labels

To add AdSense, place the ad code in appropriate locations within the components, ensuring they don't interfere with user experience.

## License

This project is open source and available under the MIT License.
