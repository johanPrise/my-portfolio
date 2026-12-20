import { useId } from 'react'

const PHOTO_PETALS = ['#f9a11b', '#f5d313', '#a5cf3c', '#4fb684', '#4aa3da', '#7d70b8', '#c466a5', '#ef4b3e']

const FolderArt = () => {
    const id = useId()
    return (
        <>
            <defs>
                <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#5cc3ff" />
                    <stop offset="1" stopColor="#0a7cf5" />
                </linearGradient>
            </defs>
            <path d="M11 20.5a4.5 4.5 0 0 1 4.5-4.5h9.2c1.2 0 2.3.5 3.1 1.3l2 2c.8.8 1.9 1.2 3 1.2h11.7a4.5 4.5 0 0 1 4.5 4.5V30H11z" fill="#0867d2" />
            <rect x="11" y="24" width="38" height="22" rx="4.5" fill={`url(#${id})`} />
            <path d="M15 24.6h30" stroke="#fff" strokeOpacity=".55" strokeWidth="1" strokeLinecap="round" />
        </>
    )
}

const ResumeArt = () => (
    <>
        <path d="M18 10h17l9 9v28a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z" fill="#fff" />
        <path d="M35 10l9 9h-6a3 3 0 0 1-3-3z" fill="#ffc9c4" />
        <circle cx="23.5" cy="22" r="3.6" fill="#ff5a4f" />
        <path d="M17.8 31.5a5.7 5 0 0 1 11.4 0z" fill="#ff5a4f" />
        <path d="M20 37h19.5M20 42h13" stroke="#ff5a4f" strokeOpacity=".45" strokeWidth="2.6" strokeLinecap="round" />
    </>
)

const MailArt = () => (
    <>
        <rect x="9" y="16" width="42" height="28" rx="5.5" fill="#fff" />
        <path d="M11 19l15.6 13.8a5.2 5.2 0 0 0 6.8 0L49 19M11.5 41.5L24.5 30.5M48.5 41.5L35.5 30.5" fill="none" stroke="#1f8df5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
)

const SafariArt = () => {
    const id = useId()
    return (
        <>
            <defs>
                <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#1ed0fb" />
                    <stop offset="1" stopColor="#1b62ee" />
                </linearGradient>
            </defs>
            <circle cx="30" cy="30" r="25" fill={`url(#${id})`} />
            <circle cx="30" cy="30" r="21.5" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="3.6" strokeDasharray=".75 1.5" pathLength="90" />
            <path d="M45.5 14.5L33 33 27 27z" fill="#ff4236" />
            <path d="M14.5 45.5L27 27l6 6z" fill="#fff" />
        </>
    )
}

const PhotosArt = () => (
    <g style={{ isolation: 'isolate' }}>
        {PHOTO_PETALS.map((color, index) => (
            <rect
                key={color}
                x="23.2"
                y="7.5"
                width="13.6"
                height="21.5"
                rx="6.8"
                fill={color}
                fillOpacity=".88"
                transform={`rotate(${index * 45} 30 30)`}
                style={{ mixBlendMode: 'multiply' }}
            />
        ))}
    </g>
)

const SkillsArt = () => (
    <>
        <path d="M14 20l9 8-9 8" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="27" y="35" width="17" height="4" rx="2" fill="#3ddc84" />
    </>
)

const GithubArt = () => (
    <path
        transform="translate(11.5 11.5) scale(1.54)"
        fill="#fff"
        d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
    />
)

const LinkedinArt = () => (
    <g fill="#fff">
        <circle cx="18.5" cy="17.5" r="3.7" />
        <rect x="15.2" y="24" width="6.6" height="21" rx="1" />
        <path d="M26 25a1 1 0 0 1 1-1h4.4a1 1 0 0 1 1 1v2c1.3-2.2 3.7-3.5 6.5-3.5 5.2 0 7.6 3.3 7.6 8.9V44a1 1 0 0 1-1 1h-4.6a1 1 0 0 1-1-1V33.6c0-2.7-1-4.2-3.3-4.2-2.5 0-4 1.7-4 4.5V44a1 1 0 0 1-1 1H27a1 1 0 0 1-1-1z" />
    </g>
)

const ART = {
    projects: FolderArt,
    resume: ResumeArt,
    contact: MailArt,
    techWatch: SafariArt,
    gallery: PhotosArt,
    skills: SkillsArt,
    github: GithubArt,
    linkedin: LinkedinArt,
}

const AppIcon = ({ name }) => {
    const Art = ART[name]
    return (
        <span className={`mobile-app-icon mobile-app-icon-${name}`} aria-hidden="true">
            <svg viewBox="0 0 60 60"><Art /></svg>
        </span>
    )
}

export default AppIcon
