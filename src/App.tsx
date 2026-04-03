import { useScrollY } from './hooks/useScroll'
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
  const scrollY = useScrollY()

  return (
    <>
      <Nav     scrollY={scrollY} />
      <Hero    scrollY={scrollY} />
      <Marquee />
      <About   scrollY={scrollY} />
      <Work    scrollY={scrollY} />
      <Hobbies />
      <Journey scrollY={scrollY} />
      <Contact />
      <Footer  />
    </>
  )
}
