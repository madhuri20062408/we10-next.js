# Next.js Blog Platform

A high-performance, SEO-optimized blog platform built with Next.js, MDX, and Docker.

## Features

- **SSG & App Router**: Full Static Site Generation for maximum speed and SEO.
- **MDX Content**: Write posts in Markdown with full JSX support.
- **Optimized Images**: Automatic image optimization via `next/image`.
- **Syntax Highlighting**: Prism.js integration for code blocks.
- **Theme Support**: Dark and light mode with system preference detection.
- **Automated SEO**: Sitemap and RSS feed generated at build time.
- **Containerized**: Ready to deploy with Docker and Docker Compose.

## Prerequisites

- Node.js 18+
- Docker & Docker Compose (optional, for containerization)

## Installation

1. **Clone the repository**
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

## Development

Run the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Docker Deployment (Recommended)

Build and run the containerized application:
```bash
docker-compose up --build
```
The application will be accessible at `http://localhost:3000`.

## Directory Structure

- `/content`: Local MDX files for blog posts.
- `/src/app`: App Router pages and layouts.
- `/src/components`: Reusable UI components.
- `/src/lib`: Data fetching and utility logic.
- `/public`: Static assets, sitemap, and RSS feed.

## Architectural Choices

- **Next.js App Router**: Leverages the latest React Server Components for improved performance and simpler data fetching.
- **next-mdx-remote/rsc**: Used for rendering MDX content on the server, ensuring faster TTI (Time to Interactive).
- **Tailwind CSS**: Utility-first styling for rapid development and consistent design tokens.
- **Local MDX Storage**: Provides a git-based CMS experience which is often preferred for developer-centric blogs.
