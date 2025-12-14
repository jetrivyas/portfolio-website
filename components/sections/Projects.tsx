'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code, Palette, Rocket, Zap, Globe, Database } from 'lucide-react'
import RadialOrbitalTimeline from '@/components/ui/radial-orbital-timeline'


gsap.registerPlugin(ScrollTrigger)

const projectsData = [
  {
    id: 1,
    title: 'Verta-Meeting Analyzer',
    date: '2025',
    content:
       'A full-featured AI meeting intelligence platform that analyzes recorded meetings to deliver structured transcripts, speaker-aware insights, sentiment analysis, action items, and executive-ready summaries, built with a modern full-stack architecture and generative AI integration',
    category: 'AI Models',
    icon: Globe,
    relatedIds: [2, 3],
    status: 'completed' as const,
    energy: 100,
    liveUrl: 'https://verta-meeting-analyzer.vercel.app',
    githubUrl: 'https://github.com/jetrivyas/verta-meeting-analyzer',
  },
  {
    id: 2,
    title: 'CodesName-Game',
    date: '2024',
    content:
      'A full-featured multiplayer word-based strategy game inspired by Codenames, built using a complete full-stack architecture with real-time gameplay, team-based turns, role-based access (spymaster and operatives), dynamic board generation, and interactive UI for an engaging online experience.',
    category: 'Full Stack',
    icon: Code,
    relatedIds: [1, 4],
    status: 'completed' as const,
    energy: 95,
    liveUrl: 'https://codenames-game.vercel.app',
    githubUrl: 'https://github.com/jetrivyas/codenames-game',
  },
  {
    id: 3,
    title: 'Git-Star-Prediction',
    date: '2024',
    content:
      'A comprehensive GitHub Stars Predictor web application built with a full-stack architecture, integrating machine learning for accurate star predictions, user-friendly forms for repository input, real-time prediction results, model persistence, and an interactive dashboard to visualize and compare repository popularity trends.',
    category: 'Frontend',
    icon: Palette,
    relatedIds: [1, 5],
    status: 'completed' as const,
    energy: 90,
    liveUrl: 'https://git-star-prediction.vercel.app',
    githubUrl: 'https://github.com/jetrivyas/git-star-prediction',
  },
  {
    id: 4,
    title: 'Portfolio CMS',
    date: '2024',
    content:
      'Content management system for portfolios with drag-and-drop interface and real-time preview.',
    category: 'Full Stack',
    icon: Rocket,
    relatedIds: [2, 6],
    status: 'in-progress' as const,
    energy: 75,
    liveUrl: 'https://portfolio-cms.vercel.app',
    githubUrl: 'https://github.com/jetrivyas/portfolio-cms',
  },
  {
    id: 5,
    title: 'Analytics Dashboard',
    date: '2024',
    content:
      'Real-time analytics dashboard with interactive charts and data visualization using D3.js.',
    category: 'Data Visualization',
    icon: Zap,
    relatedIds: [3, 6],
    status: 'in-progress' as const,
    energy: 85,
    liveUrl: 'https://analytics-dashboard.vercel.app',
    githubUrl: 'https://github.com/jetrivyas/analytics-dashboard',
  },
  {
    id: 6,
    title: 'API Gateway',
    date: '2024',
    content:
      'Microservices API gateway with authentication, rate limiting, and monitoring capabilities.',
    category: 'Backend',
    icon: Database,
    relatedIds: [4, 5],
    status: 'pending' as const,
    energy: 60,
    liveUrl: 'https://api-gateway.vercel.app',
    githubUrl: 'https://github.com/jetrivyas/api-gateway',
  },
]

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)

  // Animation function
  const runProjectsAnimation = () => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // Reset elements first
      gsap.set('.projects-heading', {
        opacity: 0,
        y: 50
      })

      // Animate in
      gsap.to('.projects-heading', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.1
      })
    }, sectionRef)

    return ctx
  }

  // Run animation on scroll
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      end: 'bottom 20%',
      onEnter: runProjectsAnimation,
      onEnterBack: runProjectsAnimation
    })

    return () => {
      trigger.kill()
    }
  }, [])

  return (
    <section 
      id="projects" 
      className="bg-white dark:bg-black" 
      ref={sectionRef}
    >
      <div className="projects-heading text-center pt-20 pb-8 relative z-10">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
          My Projects
        </h2>
        <p className="text-lg text-gray-600 dark:text-white/70 max-w-2xl mx-auto px-4">
          Explore my interactive project timeline. Click on any project to see details and connections.
        </p>
      </div>
      <RadialOrbitalTimeline timelineData={projectsData} />
    </section>
  )
}