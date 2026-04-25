import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FluidSurface from '../components/FluidSurface'
import Navigation from '../components/Navigation'
import Hero from '../sections/Hero'
import Manifesto from '../sections/Manifesto'
import UserJourneys from '../sections/UserJourneys'
import Architecture from '../sections/Architecture'
import AgentBuilder from '../sections/AgentBuilder'
import Footer from '../sections/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [])

  return (
    <div style={{ position: 'relative' }}>
      <FluidSurface />
      <Navigation />
      <Hero />
      <Manifesto />
      <UserJourneys />
      <Architecture />
      <AgentBuilder />
      <Footer />
    </div>
  )
}
