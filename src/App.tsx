
import './App.css'
import {Dock, Home, Navbar, Welcome} from '#components'
import {Finder, Resume, Safari, Terminal, Text, Image, Contact, Photos, Trash} from '#windows'

function App() {


  return (
        <main>
            <Navbar />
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
