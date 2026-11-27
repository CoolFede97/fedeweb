import { useState } from 'react'
import ContactSection from './components/ContactSection'
import AboutMeModal from './components/AboutMeModal'
import Hero from './components/Hero'
import ProjectsModal from './components/ProjectsModal'
import StorySection from './components/StorySection'
import './App.css'

const storySections = [
  {
    id: 'historia',
    title: 'How I started programming',
    text: 'During highschool I attended a pixel art course where our teacher used our art to create games with Unity. One day we told him we wanted to make our own games too, so he taught us',
    side: 'left',
    image: '/pixelArtA.png',
  },
  {
    title: 'Little game dev',
    text: 'During class and at home, I coded silly games about friends. They were funny and they taught me the fundamentals',
    side: 'right',
    image: '/miniGames.png',
    button: { label: 'Check out', href: 'https://itch.io/search?q=coolfede97' },
  },
  {
    title: 'My first project',
    text: 'In my highschool we had a subject for three in which we were able to think of an idea and develop it with a team. The first year I decided to recreate the game "The Binding of Isaac", but with a character called "Nachoo"',
    side: 'right',
    image: '/tbon.png',
    button: { label: 'Try it', href: 'https://itch.io/search?q=coolfede97' },
  },
  {
    title: 'Ruam Engine',
    text: 'Coding became more interesting the following year when I turned 16. I decided that I wanted to stop using Unity in order to create my own Game Engine, with its own physics, graphics, and more',
    side: 'left',
    image: '/ruamEngine.png',
    button: { label: 'Visit', href: 'https://github.com/CoolFede97/RuamEngine' },
  },
  {
    title: 'World Maker',
    text: 'In my last year in highschool, me and two friends decided to create a software that generates 3D worlds procedurally for indie developers who want to create games with huge worlds but that do not have enough resources for doing it themselves',
    side: 'left',
    image: '/worldMaker.png',
    button: { label: 'Take a look', href: 'https://github.com/Santinorua/WorldMaker' },
  }
]

const projects = [
  {
    title: 'Little games in itch.io',
    description: 'All the silly games I created when I started coding for the first time',
    technologies: ['Unity', 'Godot'],
    image: '/itchio.png',
    href: 'https://coolfede97.itch.io/',
  },
  {
    title: 'The Binding of Naacho',
    description: 'A recreation of The Binding Of Isaac',
    technologies: ['Unity'],
    image: '/tbonLogo.png',
    href: 'https://example.com/proyecto-dos',
  },
  {
    title: 'Ruam Engine',
    description: 'My own game engine with physics, rendering and an aproximation to a ECS. Made with OpenGL and C++',
    technologies: ['C++', 'OpenGL'],
    image: '/ruso.jpg',
    href: 'https://github.com/CoolFede97/RuamEngine',
  },
  {
    title: 'World Maker',
    description: 'A 3D world generator which lets you personalize how its created and its exportable to GLB',
    technologies: ['C++', 'OpenGL'],
    image: '/wmLogo.png',
    href: 'https://github.com/Santinorua/WorldMaker',
  }
]

function App() {
  const [isProjectsOpen, setIsProjectsOpen] = useState(false)
  const [isAboutOpen, setIsAboutOpen] = useState(false)

  return (
    <main>
      <Hero
        onProjectsClick={() => setIsProjectsOpen(true)}
        onAboutClick={() => setIsAboutOpen(true)}
      />
      {storySections.map((section) => (
        <StorySection key={section.title} {...section} />
      ))}
      <ContactSection />
      {isProjectsOpen && <ProjectsModal onClose={() => setIsProjectsOpen(false)} projects={projects} />}
      {isAboutOpen && <AboutMeModal onClose={() => setIsAboutOpen(false)} />}
    </main>
  )
}

export default App
