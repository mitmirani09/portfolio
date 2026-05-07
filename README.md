# Mit Mirani - Full-Stack Developer Portfolio

A modern, highly interactive, and premium dark-themed portfolio website showcasing my engineering journey, technical skills, and software projects. Built with performance and fluid user experiences in mind.

![Portfolio Preview](./public/nexus.jpg) <!-- Update placeholder if a full screenshot is added later -->

## ✨ Features

- **Interactive Sandbox Hero**: A dynamic hero section featuring a real-time control panel where visitors can tweak the site's theme (Default, Cyberpunk, Minimal), border radii, and toggle ambient glow effects.
- **Fluid Animations**: Complex layout animations, scroll-spy navigation, and micro-interactions powered by **Framer Motion**. Orbiting gradient background effects add life to the interface.
- **Premium Dark Aesthetic**: Custom Tailwind CSS styling utilizing glassmorphism, glowing gradients, drop shadows, and alternating timeline layouts to achieve a sleek, high-end feel.
- **Responsive Architecture**: Fully responsive grid layouts and mobile-friendly navigation that perfectly adapts from ultrawide desktops to mobile screens.
- **Dynamic Content**:
  - **Projects**: Conditional rendering for source code and live demo links.
  - **Experience**: An alternating vertical timeline with an animated current status node.
  - **Tech Stack**: A structured grid featuring a mouse-tracking hover spotlight effect.

## 🛠️ Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/) & Custom SVGs
- **Typography**: 
  - [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (Headings, Labels, and Navigation)
  - [Inter](https://fonts.google.com/specimen/Inter) (Body Text, Paragraphs)

## 📁 Project Structure

The project is heavily componentized for maximum modularity:

```
├── app/
│   ├── layout.tsx         # Root layout with global font configurations
│   ├── page.tsx           # Main page assembling all components
│   └── globals.css        # Tailwind directives and base CSS configurations
├── components/
│   ├── Navbar.tsx         # Sticky navigation with scroll-spy
│   ├── Footer.tsx         # Responsive footer with social links
│   └── sections/          # Core page sections
│       ├── Hero.tsx       # Interactive hero with state-driven themes
│       ├── TechStack.tsx  # Grid of technical skills with hover effects
│       ├── Projects.tsx   # 3-part structured project cards
│       ├── Experience.tsx # Alternating vertical timeline
│       ├── Services.tsx   # Expertise grid with gradient hovers
│       └── Contact.tsx    # Contact form and location details
```

## 🚀 Getting Started

To run this project locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mitmirani09/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **View the application:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔗 Connect with me

- **GitHub**: [mitmirani09](https://github.com/mitmirani09)
- **LinkedIn**: [Mit Mirani](https://www.linkedin.com/in/mit-mirani/)
- **HackerRank**: [miranimit_mm](https://www.hackerrank.com/profile/miranimit_mm)

---
*Designed & Built by Mit Mirani.*
