import Nav     from './components/Nav'
import Hero    from './components/Hero'
import Marquee from './components/Marquee'
import About   from './components/About'
import Work    from './components/Work'
import Hobbies from './components/Hobbies'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Footer  from './components/Footer'
import './index.css'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Hobbies />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
