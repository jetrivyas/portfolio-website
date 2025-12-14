'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, GraduationCap, Trophy, Star } from 'lucide-react'
import { MorphingCardStack } from '@/components/ui/morphing-card-stack'


gsap.registerPlugin(ScrollTrigger)

const certificates = [
  {
    id: '1',
    title: 'Exploratory Data Analysis for Machine Learning',
    description: 'IBM - 2025. Expertise in machine learning and understanding data.',
    icon: <Award className="h-5 w-5 text-white" />,
    gradient: 'linear-gradient(135deg, #667eea 0%, #a8c5e3 100%)', // Deep blue to light blue
    viewUrl: 'https://coursera.org/verify/CCBPSKXN2B9O',
    
    category: 'Technical',
  },
  {
    id: '2',
    title: 'Introduction to HTML, CSS, & JavaScrip',
    description: 'Cousera - 2025. Advanced web patterns, hooks, and performance optimization.',
    icon: <GraduationCap className="h-5 w-5 text-white" />,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #c3e4ff 100%)', // Bright blue to pale blue
    viewUrl: 'https://coursera.org/verify/0O7V6LLFECYY',
    category: 'Technical',
  },
  
 
  {
    id: '3',
    title: 'LJ Innovation Village Certification',
    description: 'LJ Innovation Village - 2024. Participated in event with an automatic recipe generator based on ingredients.',
    icon: <Award className="h-5 w-5 text-white" />,
    gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)', // Green gradient
    imageUrl: '/LJ Innovation village Cirtification.jpg',
    
    category: 'Technical',
  },
  {
    id: '4',
    title: 'Desert Camping Certification',
    description: 'Invincible - 2025. Jaisalmer Desert Camping adventure and survival skills training.',
    icon: <GraduationCap className="h-5 w-5 text-white" />,
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)', // Orange gradient
    imageUrl: '/Certification of Desert Camping.jpg',
    
    category: 'Non-Technical',
  },
  {
    id: '5',
    title: 'Box Cricket Championship',
    description: 'LJ Carpe Diem - 2025. Secured 2nd Position with exceptional dedication and enthusiasm.',
    icon: <Trophy className="h-5 w-5 text-white" />,
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', // Pink to red gradient
    imageUrl: '/Box Cricket.jpg',
    
    category: 'Non-Technical',
  },
]

export default function Certificates() {
  const sectionRef = useRef<HTMLElement>(null)

  // Animation function
  const runCertificatesAnimation = () => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // Reset elements first
      gsap.set('.certificates-title', {
        opacity: 0,
        y: 50
      })

      // Animate in
      gsap.to('.certificates-title', {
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
      onEnter: runCertificatesAnimation,
      onEnterBack: runCertificatesAnimation
    })

    return () => {
      trigger.kill()
    }
  }, [])

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/50"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="certificates-title text-4xl sm:text-5xl font-bold text-center mb-8 text-gray-900 dark:text-white">
          Certificates & Achievements
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Professional certifications and courses I've completed to enhance my skills.
        </p>

        <div className="max-w-4xl mx-auto">
          <MorphingCardStack 
            cards={certificates} 
            defaultLayout="stack"
            onCardClick={(card) => {
              console.log('Certificate clicked:', card.title)
              // You can add additional click handling here if needed
            }}
          />
        </div>
      </div>
    </section>
  )
}