import { useReveal, useCountUp } from './hooks/useReveal'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Menu from './components/Menu'
import Experience from './components/Experience'
import Reservation from './components/Reservation'
import Testimonials from './components/Testimonials'
import Hours from './components/Hours'
import Footer from './components/Footer'

export default function App() {
  useReveal()
  useCountUp()

  return (
    <>
      <Nav />
      <Hero />
      <Stats />
      <About />
      <Menu />
      <Experience />
      <Reservation />
      <Testimonials />
      <Hours />
      <Footer />
    </>
  )
}
