import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />

    <div id="about">
      <h1>Percy Tizio</h1>
      <div id='intropara'>
        <p>Percy is a Backend Software Dev, working toward an Master's Degree in Computer Science at Georgia Tech.
          They graduated Summa Cum Laude from University of North Texas with a Bachelor's in Computer Science and an Associate's in Web Development from Collin college.
        </p>

        <p>They are a medical and accessibility focused developer, with multiple accessibility focused projects.</p>
      </div>

            <br></br>
        <Education />
        <br></br>
        <Skills />

    </div>

      <Projects />
      <Contact />

    </>
  )
}

export default App
