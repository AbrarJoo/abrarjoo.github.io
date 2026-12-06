import HeaderLeft from './components/HeaderLeft'
import Home from './components/Home'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Skills from './components/Skills'

const App = () => {
  return (

    <>
    <div className="flex min-h-screen w-full subpixel-antialiased">
      <HeaderLeft />

      <main className='flex-3 '>
        <Home />
        <Skills />
        <Projects />
        <Contact />

      </main>

    </div>
    </>
    
  )
}

export default App
