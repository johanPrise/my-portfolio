const navLinks = [
    {
        id: 1,
        name: "Projects",
        type: "finder",
    },
    {
        id: 3,
        name: "Contact",
        type: "contact",
    },
    {
        id: 4,
        name: "Resume",
        type: "resume",
    },
];

const navIcons = [
    {
        id: 1,
        img: "/icons/wifi.svg",
    },
    {
        id: 2,
        img: "/icons/search.svg",
    },
    {
        id: 3,
        img: "/icons/user.svg",
    },
    {
        id: 4,
        img: "/icons/mode.svg",
    },
];

const dockApps = [
    {
        id: "finder",
        nameKey: "dock.portfolio",
        icon: "finder.png",
    },
    {
        id: "safari",
        nameKey: "dock.veille",
        icon: "safari.png",
    },
    {
        id: "photos",
        nameKey: "dock.gallery",
        icon: "photos.png",
    },
    {
        id: "contact",
        nameKey: "dock.contact",
        icon: "contact.png",
    },
    {
        id: "terminal",
        nameKey: "dock.skills",
        icon: "terminal.png",
    },
    {
        id: "trash",
        nameKey: "dock.funzone",
        icon: "trash.png",
    },
];

const blogPosts = [
    {
        id: 1,
        date: "Ressource",
        title:
            "React Documentation - Le guide officiel pour maîtriser React",
        image: "/images/blog1.png",
        link: "https://react.dev/learn",
    },
    {
        id: 2,
        date: "Ressource",
        title: "Node.js Best Practices - Guide complet des bonnes pratiques Node",
        image: "/images/blog2.png",
        link: "https://github.com/goldbergyoni/nodebestpractices",
    },
    {
        id: 3,
        date: "Ressource",
        title: "JavaScript.info - Le tutoriel JavaScript moderne et complet",
        image: "/images/blog3.png",
        link: "https://javascript.info/",
    },
];

const techStack = [
    {
        category: "Frontend",
        items: ["React", "Angular", "HTML/CSS", "Tailwind CSS"],
    },
    {
        category: "Backend",
        items: ["Node.js", "Express", "NestJS"],
    },
    {
        category: "Langages",
        items: ["JavaScript", "TypeScript", "Python"],
    },
    {
        category: "Styling",
        items: ["SCSS", "Tailwind CSS", "WordPress/Elementor"],
    },
    {
        category: "Database",
        items: ["MongoDB", "NoSQL"],
    },
    {
        category: "Dev Tools",
        items: ["Git", "Docker", "Postman"],
    },
];

const socials = [
    {
        id: 1,
        text: "Github",
        icon: "/icons/github.svg",
        bg: "#f4656b",
        link: "https://github.com/johanPrise",
    },
    {
        id: 2,
        text: "LinkedIn",
        icon: "/icons/linkedin.svg",
        bg: "#0077b5",
        link: "https://www.linkedin.com/in/johan-yorick-priso-1ba271285",
    },
    {
        id: 3,
        text: "Email",
        icon: "/icons/mail.svg",
        bg: "#4bcb63",
        link: "mailto:prisojohan2@gmail.com",
    },
];

export {
    navLinks,
    navIcons,
    dockApps,
    blogPosts,
    techStack,
    socials,
};

const WORK_LOCATION = {
    id: 1,
    type: "work",
    name: "Work",
    nameKey: "dock.work",
    icon: "/icons/work.svg",
    kind: "folder",
    children: [
        // ▶ Project 1 - Scory-Bot (En cours)
        {
            id: "1.1",
            name: "Scory-Bot (Telegram Bot)",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-5",
            windowPosition: "top-[5vh] left-5",
            children: [
                {
                    id: "1.1.1",
                    name: "Scory-Bot Project.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    descriptionKey: "data.projects.scorybot.description",
                },
                {
                    id: "1.1.2",
                    name: "github-repo.com",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://github.com/johanPrise/Scory-bot",
                    position: "top-10 right-20",
                },
                {
                    id: "1.1.3",
                    name: "scory-bot.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/project-1.png",
                },
            ],
        },

        // ▶ Project 2 - App-Venture
        {
            id: "1.2",
            name: "App-Venture",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-52 right-80",
            windowPosition: "top-[20vh] left-7",
            children: [
                {
                    id: "1.2.1",
                    name: "App-Venture Project.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 right-10",
                    descriptionKey: "data.projects.appventure.description",
                },
                {
                    id: "1.2.2",
                    name: "app-venture.com",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://app-venture-y7hi.vercel.app/",
                    position: "top-20 left-20",
                },
                {
                    id: "1.2.3",
                    name: "app-venture.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 left-80",
                    imageUrl: "/images/project-2.png",
                },
            ],
        },

        // ▶ Project 3 - Blog MERN IWOMI Technologies
        {
            id: "1.3",
            name: "Blog Full-Stack MERN",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-80",
            windowPosition: "top-[33vh] left-7",
            children: [
                {
                    id: "1.3.1",
                    name: "Blog MERN Project.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    descriptionKey: "data.projects.blogmern.description",
                },
                {
                    id: "1.3.2",
                    name: "blog-mern.com",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://iwomi-blog.netlify.app/",
                    position: "top-10 right-20",
                },
                {
                    id: "1.3.3",
                    name: "blog-mern.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/project-3.png",
                },
            ],
        },
    ],
};

const ABOUT_LOCATION = {
    id: 2,
    type: "about",
    name: "About me",
    nameKey: "dock.about",
    icon: "/icons/info.svg",
    kind: "folder",
    children: [
        {
            id: "2.1",
            name: "me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-5",
            imageUrl: "/images/johan.jpg",
        },
        {
            id: "2.2",
            name: "casual-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-28 right-72",
            imageUrl: "/images/yorick-2.png",
        },
        {
            id: "2.4",
            name: "about-me.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-60 left-5",
            subtitleKey: "data.about.subtitle",
            image: "/images/johan.jpg",
            descriptionKey: "data.about.description",
        },
    ],
};

const RESUME_LOCATION = {
    id: 3,
    type: "resume",
    name: "Resume",
    nameKey: "dock.resume",
    icon: "/icons/file.svg",
    kind: "folder",
    children: [
        {
            id: "3.1",
            name: "Resume.pdf",
            icon: "/images/pdf.png",
            kind: "file",
            fileType: "pdf",
        },
    ],
};

const TRASH_LOCATION = {
    id: 4,
    type: "trash",
    name: "Trash",
    nameKey: "dock.funzone",
    icon: "/icons/trash.svg",
    kind: "folder",
    children: [
        {
            id: "4.1",
            name: "trash1.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-10",
            imageUrl: "/images/trash-1.png",
        },
        {
            id: "4.2",
            name: "trash2.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-40 left-80",
            imageUrl: "/images/trash-2.png",
        },
    ],
};

export const locations = {
    work: WORK_LOCATION,
    about: ABOUT_LOCATION,
    resume: RESUME_LOCATION,
    trash: TRASH_LOCATION,
};
