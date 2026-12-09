import type { Project } from "./types";




const projects: Project[] = [
    {
        slug: 'ai-map-generator',
        title: 'AI Dungeon Map Generator',
        summary: 'Generates dungeon maps using AI.  React frontend, Flask backend.',
        category: 'software',
        tags: ['react', 'flask', 'python', 'ai'],
        date: '2026-03-18',
        featured: true,
        repoUrl: 'https://github.com/wsaronam/ai-map-generator',
        liveUrl: 'https://ai-map-generator-beta.vercel.app',
    },

    {
        slug: 'web-vulnerability-scanner',
        title: 'Web Vulnerability Scanner',
        summary: 'Scans web applications for security vulnerabilities.  React frontend, Flask backend.',
        category: 'security',
        tags: ['react', 'flask', 'python'],
        date: '2026-06-02',
        featured: true,
        repoUrl: 'https://github.com/wsaronam/web-vulnerability-scanner',
        liveUrl: 'https://web-vulnerability-scanner-kohl.vercel.app',
    },

    {
        slug: 'my-portfolio',
        title: 'My Portfolio',
        summary: 'Full-stack TypeScript site with a blog I publish from my own admin panel. React frontend, Fastify API and PostgreSQL, with tests, CI and an A+ security headers grade.',
        category: 'software',
        tags: ['react', 'typescript', 'fastify', 'postgresql'],
        date: '2026-11-28',
        featured: true,
        repoUrl: 'https://github.com/wsaronam/my-portfolio',
        liveUrl: 'https://my-portfolio-five-henna-52.vercel.app/',
    },

    {
        slug: 'phishing-detector',
        title: 'Phishing URL Detector',
        summary: 'Scores links for phishing risk and explains every finding, from brand look-alikes to brand names hidden in subdomains. React frontend, FastAPI backend, with private scan history, rate limiting and a CI security pipeline.',
        category: 'security',
        tags: ['react', 'fastapi', 'python', 'security'],
        date: '2026-07-14',
        featured: true,
        repoUrl: 'https://github.com/wsaronam/phishing-detector',
        liveUrl: 'https://phishing-detector-lyart.vercel.app/',
    },
]



export function getAllProjects(): Project[] {
    return [...projects];
}


export function getFeaturedProjects(): Project[] {
    return getAllProjects().filter((project) => project.featured);
}


export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((project) => project.slug === slug);
}


export type AdjacentProjects = {
    previous?: Project
    next?: Project
}

export function getAdjacentProjects(slug: string): AdjacentProjects {
    const all = getAllProjects();
    const index = all.findIndex((project) => project.slug === slug);

    if (index === -1) {
        return {};
    }

    return {
        previous: index > 0 ? all[index - 1] : undefined,
        next: index < all.length - 1 ? all[index + 1] : undefined
    }
}