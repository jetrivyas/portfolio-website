# Personal Portfolio Website

A modern, responsive portfolio website built with Next.js, TailwindCSS, and GSAP animations.

## Features

- 🎨 Modern, clean, and professional design
- 🌙 Dark/Light theme toggle
- 📱 Fully responsive for all devices
- ⚡ Fast loading and SEO optimized
- 🎭 Smooth GSAP animations and transitions
- 📧 Contact form with validation
- 🎯 Project filtering by category
- 📜 Certificate carousel
- 🔍 SEO friendly with meta tags and sitemap

## Tech Stack

- **Framework:** Next.js 15 with App Router
- **Styling:** TailwindCSS
- **Animations:** GSAP (GreenSock)
- **Icons:** Lucide React
- **Theme:** next-themes
- **Language:** TypeScript

## Getting Started

1. **Clone the repository:**
```bash
git clone <your-repo-url>
cd portfolio-website
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## Customization

### Personal Information

Update the following files with your personal information:

1. **app/layout.tsx** - Update metadata (title, description, etc.)
2. **components/sections/Hero.tsx** - Update name, tagline, and description
3. **components/sections/About.tsx** - Update education, skills, and experience
4. **components/sections/Projects.tsx** - Add your projects
5. **components/sections/Certificates.tsx** - Add your certificates
6. **components/sections/Contact.tsx** - Update contact information
7. **components/Footer.tsx** - Update footer information

### Styling

- Colors and themes can be customized in `tailwind.config.js`
- Global styles are in `app/globals.css`
- Component-specific styles use TailwindCSS classes

### SEO

- Update `app/sitemap.ts` with your domain
- Update `app/robots.ts` with your domain
- Modify metadata in `app/layout.tsx`

## Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── sections/
│   │   ├── About.tsx
│   │   ├── Certificates.tsx
│   │   ├── Contact.tsx
│   │   ├── Hero.tsx
│   │   └── Projects.tsx
│   ├── Footer.tsx
│   ├── Navigation.tsx
│   └── ThemeProvider.tsx
└── lib/
    └── utils.ts
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with one click

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- DigitalOcean App Platform

## Performance Optimizations

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting and lazy loading
- ✅ SEO meta tags and structured data
- ✅ Optimized fonts with next/font
- ✅ Efficient CSS with TailwindCSS
- ✅ Smooth animations with GSAP

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

Feel free to reach out if you have any questions or suggestions!

- Email: your.email@example.com
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourusername)
- GitHub: [Your GitHub](https://github.com/yourusername)
