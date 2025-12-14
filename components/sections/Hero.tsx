'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import { ChromeGrid } from '@/components/ui/chrome-grid-lazy'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  // Animation function
  const runHeroAnimation = () => {
    if (!heroRef.current) return

    // Reset elements first
    gsap.set('.hero-title, .hero-subtitle, .hero-description, .hero-buttons, .hero-social', {
      opacity: 0,
      y: 30
    })

    // Animate in
    gsap.to('.hero-title, .hero-subtitle, .hero-description, .hero-buttons, .hero-social', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out'
    })
  }

  // Run animation on mount and scroll
  useEffect(() => {
    // Initial animation
    const initialTimer = setTimeout(runHeroAnimation, 300)

    // ScrollTrigger for re-animation
    const trigger = ScrollTrigger.create({
      trigger: heroRef.current,
      start: 'top 80%',
      end: 'bottom 20%',
      onEnter: runHeroAnimation,
      onEnterBack: runHeroAnimation
    })

    return () => {
      clearTimeout(initialTimer)
      trigger.kill()
    }
  }, [])

  return (
    <section
      id="home"
      ref={heroRef}
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 relative overflow-hidden"
    >
      {/* ChromeGrid Background */}
      <div className="absolute inset-0 z-0">
        <ChromeGrid isVisible={true} />
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h1 className="hero-title text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-white dark:text-white">
          Hi, I'm{' '}
          <span className="text-white dark:text-white">Vyas Jetri</span>
        </h1>
        <p className="hero-subtitle text-2xl sm:text-3xl text-white/90 dark:text-white/90 mb-6">
          AI/ML Model Developer with Full Stack Enthusiast
        </p>
        <p className="hero-description text-lg text-white/70 dark:text-white/70 mb-8 max-w-2xl mx-auto">
          I design and build intelligent, data-driven solutions using modern AI and machine learning technologies. 
          Passionate about transforming data into insights, developing scalable models,
          and delivering impactful, real-world applications with clean, efficient code.
        </p>
        <div className="hero-buttons flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600 text-white rounded-lg hover:shadow-2xl hover:scale-105 transition-all font-medium"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-white/30 text-white backdrop-blur-sm rounded-lg hover:bg-white/10 hover:border-white/50 transition-all font-medium"
          >
            Get In Touch
          </a>
        </div>
        <div className="hero-social flex justify-center space-x-6 mt-12">
          <a
            href="https://github.com/jetrivyas/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 dark:text-white/70 hover:text-white dark:hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github size={28} />
          </a>
          <a
            href="https://www.linkedin.com/in/jetri-vyas-a3a2a726b/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 dark:text-white/70 hover:text-white dark:hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={28} />
          </a>
          <a
            href="mailto:jetrivyas1306@gmail.com"
            className="text-white/70 dark:text-white/70 hover:text-white dark:hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail size={28} />
          </a>
        </div>
        <div className="mt-16 animate-bounce">
          <a href="#about" aria-label="Scroll to about section">
            <ArrowDown className="mx-auto text-white/50 dark:text-white/50" size={32} />
          </a>
        </div>
      </div>
    </section>
  )
}
