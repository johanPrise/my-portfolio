import './App.css'
import { lazy, Suspense } from 'react'
import {Dock, Home, Navbar, Welcome} from '#components'
import MobileExperience from '#components/MobileExperience.jsx'
import Wallpaper from '#components/Wallpaper.jsx'
import SpotlightSearch from "#components/SpotlightSearch.jsx";
import useWindowStore from "#store/window.js";

const Finder = lazy(() => import('#windows/Finder.jsx'));
const Resume = lazy(() => import('#windows/Resume.jsx'));
const AboutMac = lazy(() => import('#windows/AboutMac.jsx'));
const Interview = lazy(() => import('#windows/Interview.jsx'));
const Safari = lazy(() => import('#windows/Safari.jsx'));
const Terminal = lazy(() => import('#windows/Terminal.jsx'));
const Text = lazy(() => import('#windows/Text.jsx'));
const Image = lazy(() => import('#windows/Image.jsx'));
const Contact = lazy(() => import('#windows/Contact.jsx'));
const Photos = lazy(() => import('#windows/Photos.jsx'));

function App() {
  const { windows } = useWindowStore();

  return (
        <main>
          <div className="desktop-experience">
            <Wallpaper />
            <SpotlightSearch />
            <Navbar />
            <Welcome />
            <Dock />
            {windows.terminal.isOpen && <Suspense fallback={null}><Terminal /></Suspense>}
            {windows.safari.isOpen && <Suspense fallback={null}><Safari /></Suspense>}
            {windows.resume.isOpen && <Suspense fallback={null}><Resume /></Suspense>}
            {windows.finder.isOpen && <Suspense fallback={null}><Finder /></Suspense>}
            {windows.txtfile.isOpen && <Suspense fallback={null}><Text /></Suspense>}
            {windows.imgfile.isOpen && <Suspense fallback={null}><Image /></Suspense>}
            {windows.contact.isOpen && <Suspense fallback={null}><Contact /></Suspense>}
            {windows.photos.isOpen && <Suspense fallback={null}><Photos /></Suspense>}
            {windows.aboutmac.isOpen && <Suspense fallback={null}><AboutMac /></Suspense>}
            {windows.interview.isOpen && <Suspense fallback={null}><Interview /></Suspense>}
            <Home/>
          </div>
          <MobileExperience />
        </main>
  )
}

export default App
