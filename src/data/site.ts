export type NavItem = {
    href: string;
    label: string;
    description: string;
};

export type SocialLink = {
    href: string;
    label: string;
};

export const site = {
    title: 'Nicolas Schneider',
    role: 'Associate Lead Programmer',
    company: 'Old Skull Games',
    description:
        'Technical articles, courses, and game projects by Nicolas Schneider: procedural generation, game AI, engine programming, tools, and production practices.',
    tagline:
        'Game development courses and technical write-ups: procedural generation, Git, gameplay programming, and lessons from production.',
};

export const navigation: NavItem[] = [
    {
        href: '/',
        label: 'Home',
        description: 'Overview, latest articles, and featured projects.',
    },
    {
        href: '/projects/',
        label: 'Projects',
        description: 'Game, tools, and engine projects grouped for easier scanning.',
    },
    {
        href: '/blog/',
        label: 'Blog',
        description: 'Articles, tutorials, and technical write-ups.',
    },
    {
        href: '/search/',
        label: 'Search',
        description: 'Full-text search across articles and projects.',
    },
    {
        href: '/about/',
        label: 'About',
        description: 'Career summary, teaching, and focus areas.',
    },
];

export const socialLinks: SocialLink[] = [
    {
        href: 'https://github.com/surue',
        label: 'GitHub',
    },
    {
        href: 'https://www.linkedin.com/in/nicolas-schneider-14135a170',
        label: 'LinkedIn',
    },
    {
        href: 'mailto:nschneider@oldskullgames.com',
        label: 'Email',
    },
];

export const featuredTopics = [
    'Unity tooling',
    'Procedural generation',
    'Game AI',
    'Engine programming',
    'Production workflows',
    'Technical teaching',
];