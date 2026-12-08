import iconIconCode from '@/assets/images/about/icon_code.png';
import iconSoftSkills from '@/assets/images/about/soft_skills.png';
import iconLogoCSharp from '@/assets/images/about/Logo_C_sharp.svg.png';
import iconUiUxIcon from '@/assets/images/about/ui_ux_icon.png';
import iconLogoUnity from '@/assets/images/about/Logo_Unity.png';
import iconMethodeAgile from '@/assets/images/about/methode_agile.png';
import iconIsoCLogo from '@/assets/images/about/ISO_C++_Logo.svg.png';
import iconJira from '@/assets/images/about/jira.svg';
import iconGitIcon from '@/assets/images/about/Git_icon.png';

export const aboutSections = [
    { id: 'profile', label: 'Profile' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Highlighted projects' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
];

export const aboutIntro = [
    "I'm a programmer who fell in love with coding early on, and I stayed with video games because they make technical work visible immediately. That direct loop between systems, iteration, and player experience is still what keeps me engaged.",
    'My specialization as a tools programmer pushed me to work across disciplines rather than inside a single silo. I like understanding what designers, artists, production, and programmers each need, then building workflows and systems that help them move faster with less friction.',
    'Today I work at Old Skull Games as an Associate Lead Programmer. The role combines leadership, technical decision-making, tooling, and direct collaboration with multiple departments. Alongside industry work, I have kept a strong teaching component through roles at SAE Institute and Game Sup.',
    'Outside work, I still use games as technical and design reference points. I tend to be drawn to systems-heavy games such as Factorio, Satisfactory, Europa Universalis, Civilization, and Total War, which lines up closely with the kind of production and tooling questions I enjoy solving professionally.',
];

export const experiences = [
    {
        period: 'Oct 2024 - Present',
        title: 'Associate Lead Programmer',
        company: 'Old Skull Games',
        href: 'https://oldskullgames.com/',
        description:
            'Managing small programming teams, contributing to sprint planning and milestone prioritization, handling client-facing technical discussions, and continuing to deliver tools and workflow solutions for multidisciplinary teams.',
        tags: ['tools', 'unity'],
    },
    {
        period: '2024 - Present',
        title: 'Occasional Trainer',
        company: 'Game Sup',
        href: 'https://game-sup.fr/',
        description:
            'Delivering focused training modules, including procedural generation applied to roguelike projects.',
        tags: ['unity', 'pcg'],
    },
    {
        period: 'Oct 2021 - Sep 2024',
        title: 'Tools Programmer',
        company: 'Old Skull Games',
        href: 'https://oldskullgames.com/',
        description:
            'Building tools, shared frameworks, and production-facing quality-of-life systems in Unity while working closely with level design, audio, and content workflows.',
        tags: ['tools', 'unity'],
    },
    {
        period: 'Oct 2020 - Sep 2021',
        title: 'Gameplay Programmer',
        company: 'Old Skull Games',
        href: 'https://oldskullgames.com/',
        description:
            'Gameplay work on mobile free-to-play titles, including enemy behaviors, bosses, game modes, and systemic content support.',
        tags: ['ai', 'unity', 'pcg'],
    },
    {
        period: 'Sep 2019 - Sep 2020',
        title: 'Supervisor Game Programming Section',
        company: 'SAE Institute Geneva',
        href: 'https://www.sae.edu/ch-ge/',
        description:
            'Teaching advanced procedural generation and AI while also mentoring first-year students on Unity and C++ fundamentals.',
        tags: ['ai', 'unity', 'pcg'],
    },
    {
        period: 'Feb 2019 - Apr 2019',
        title: 'Teacher Game Programming',
        company: 'SAE Institute Geneva',
        href: 'https://www.sae.edu/ch-ge/',
        description:
            'Teaching modules on procedural generation, AI, mathematics, and physics, including a final assignment to build a 2D physics engine in C++.',
        tags: ['ai', 'unity', 'pcg'],
    },
    {
        period: 'Sep 2018 - Feb 2019',
        title: 'Gameplay Programmer',
        company: 'Team Kwa Kwa',
        href: 'https://team-kwakwa.com/',
        description:
            'Working on prototype world building, procedural generation, AI behaviors, and dialogue tooling while also presenting the project at industry events.',
        tags: ['ai', 'unity', 'pcg'],
    },
    {
        period: 'May 2018',
        title: 'Gameplay Programmer',
        company: 'Oniro Forge',
        href: 'https://www.facebook.com/Oniroforge/',
        description:
            'First professional game development role on a small VR project, with contributions across features, scenes, and enemy behavior work.',
        tags: ['ai', 'unity'],
    },
];

export const highlightedProjectSlugs = [
    'cryptical-path',
    'valiant-hearts-coming-home',
    'tiny-worlds-idle-dragon-game',
    'spongebob-patty-pursuit',
    'raid-heroes',
];

export const education = [
    {
        period: '2024 - Present',
        title: 'Management training',
        description:
            'Internal management training covering communication, team organization, feedback, and support for diverse working situations.',
    },
    {
        period: 'Sep 2017 - Jul 2020',
        title: 'Bachelor of Science',
        description:
            'Bachelor of Science at SAE Institute Geneva with a focus on video game development, Unity, C++, game design, and project management.',
        href: 'https://www.sae.edu/ch-ge/',
    },
];

export const skillCards = [
    {
        title: 'Programming foundations',
        icon: iconIconCode,
        items: [
            'More than 15 years of programming across personal, academic, and professional work.',
            'Experience spanning gameplay, tools, systems, engines, and team-facing technical work.',
            'Comfortable moving between implementation details and production-level decision making.',
        ],
    },
    {
        title: 'Soft skills',
        icon: iconSoftSkills,
        items: [
            'Used to technical discussions with designers, artists, production, and programming teams.',
            'Teaching and lead roles strengthened communication, mentoring, and feedback practices.',
        ],
    },
    {
        title: 'C#',
        icon: iconLogoCSharp,
        items: [
            'Daily production language since 2017.',
            'Used across multiple professional projects and shared frameworks.',
        ],
    },
    {
        title: 'Developer UX',
        icon: iconUiUxIcon,
        items: [
            'Building user interfaces and tools for other developers and content teams.',
            'Working across external tools such as Photoshop, Maya, FMOD, and Toon Boom when workflows require it.',
        ],
    },
    {
        title: 'Unity',
        icon: iconLogoUnity,
        items: [
            'Daily Unity use since 2017.',
            'Shipped professional work across gameplay, systems, and tools programming.',
            'More than 20 game jam prototypes using Unity.',
        ],
    },
    {
        title: 'Agile practices',
        icon: iconMethodeAgile,
        items: [
            'Hands-on use of agile ceremonies and planning structures in production.',
            'Clear understanding of how rituals support delivery when they are applied pragmatically.',
        ],
    },
    {
        title: 'C++',
        icon: iconIsoCLogo,
        items: [
            'Three years of intensive education using C++.',
            'Still used for personal work and technical exploration around runtime systems.',
        ],
    },
    {
        title: 'Planning and tracking',
        icon: iconJira,
        items: [
            'Extensive Jira usage across project, milestone, and individual task tracking.',
            'Comfortable handling work from OKRs down to implementation-level tickets.',
        ],
    },
    {
        title: 'Git',
        icon: iconGitIcon,
        items: [
            'Using Git since 2017 with branch, review, and collaboration workflows.',
            'Experience bridging Git and SVN practices on larger projects.',
        ],
    },
];