import { socials } from '#constants/index.js'

const getSocialLink = (name) => socials.find(({ text }) => text === name).link

const skills = { id: 'skills', nameKey: 'mobile.skillsTab' }
const gallery = { id: 'gallery', nameKey: 'mobile.galleryTab' }
const github = { id: 'github', name: 'GitHub', href: getSocialLink('Github') }
const linkedin = { id: 'linkedin', name: 'LinkedIn', href: getSocialLink('LinkedIn') }
const projects = { id: 'projects', nameKey: 'mobile.projectsTab' }
const resume = { id: 'resume', nameKey: 'mobile.resumeTab' }
const contact = { id: 'contact', nameKey: 'mobile.contactTab' }
const techWatch = { id: 'techWatch', nameKey: 'mobile.techWatchTab' }

export const HOME_APPS = [skills, gallery, github, linkedin]
export const DOCK_APPS = [projects, resume, contact, techWatch]

export const getAppName = ({ name, nameKey }, t) => name ?? t(nameKey)
