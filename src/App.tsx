import './App.css'
import {Dock, Home, Navbar, Welcome} from '#components'
import {Finder, Resume, Safari, Terminal, Text, Image, Contact, Photos, Trash} from '#windows'
import { useRef } from 'react';
import SpotlightSearch from "#components/SpotlightSearch.jsx";
import useWindowStore from "#store/window.js";

function App() {
  const spotlightRef = useRef<any>(null);
  const { openWindow } = useWindowStore();

  // Ouvre la bonne fenêtre selon le type d'item
  const handleSpotlightSelect = (item: any) => {
    if (!item) return;
    if (item.fileType === 'img') {
      openWindow('imgfile', item);
    } else if (item.fileType === 'txt') {
      openWindow('txtfile', item);
    } else if (item.fileType === 'pdf') {
      openWindow('resume');
    } else if (item.type === 'folder' && item.parent === 'Work') {
      openWindow('finder');
    } else if (item.type === 'folder' && item.parent === 'About me') {
      openWindow('finder');
    } else if (item.type === 'about') {
      openWindow('finder');
    } else if (item.type === 'work') {
      openWindow('finder');
    } else if (item.type === 'trash') {
      openWindow('trash');
    } else if (item.type === 'resume') {
      openWindow('resume');
    } else if (item.type === 'photos') {
      openWindow('photos');
    } else if (item.type === 'contact') {
      openWindow('contact');
    } else if (item.type === 'terminal') {
      openWindow('terminal');
    } else if (item.type === 'safari') {
      openWindow('safari');
    }
  };

  return (
        <main>
            {/* @ts-ignore */}
            <SpotlightSearch ref={spotlightRef} onSelect={handleSpotlightSelect} />
            <Navbar onSearchClick={() => spotlightRef.current?.open()} />
            <Welcome />
            <Dock />
            <Terminal />
            <Safari/>
            <Resume/>
            <Finder/>
            <Text/>
            <Image/>
            <Contact/>
            <Photos/>
            <Trash/>
            <Home/>
        </main>
  )
}

export default App
