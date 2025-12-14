'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code, Palette, Zap, Users } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const skills = [
{ 
  category: 'AI / Machine Learning', 
  items: [
    'Python',
    'Machine Learning Basics',
    'Scikit-learn',
    'TensorFlow',
    'PyTorch',
    'NumPy',
    'Pandas'
  ] 
},
{ 
  category: 'LLMs & Computer Vision', 
  items: [
    'Large Language Models (LLMs)',
    'OpenAI APIs',
    'Prompt Engineering',
    'OpenCV',
    'Image Processing Basics'
  ] 
},
{ 
  category: 'Backend Development', 
  items: [
    'Node.js',
    'Express',
    'Django',
    'FastAPI',
    'REST APIs',
    'MongoDB',
    'PostgreSQL'
  ] 
},
{ 
  category: 'Frontend Development', 
  items: [
    'React',
    'Next.js',
    'TypeScript',
    'TailwindCSS'
  ] 
},
{ 
  category: 'Tools & Deployment', 
  items: [
    'Git',
    'Docker',
    'AWS (Basics)',
    'Jupyter Notebook',
    'VS Code'
  ] 
}

]

const highlights = [
  { icon: Code, title: 'Clean Code', description: 'Writing maintainable and scalable code' },
  { icon: Palette, title: 'UI/UX Design', description: 'Creating beautiful user interfaces' },
  { icon: Zap, title: 'Performance', description: 'Optimizing for speed and efficiency' },
  { icon: Users, title: 'Collaboration', description: 'Working effectively in teams' },
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  // Animation function
  const runAboutAnimation = () => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // Reset all elements first
      gsap.set('.about-title, .about-background, .about-skills, .about-card', {
        opacity: 0,
        x: 0,
        y: 30
      })

      // Title animation
      gsap.to('.about-title', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.1
      })

      // Background section from left
      gsap.to('.about-background', {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out',
      })

      // Skills section from right
      gsap.to('.about-skills', {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.8,
        delay: 0.3,
        ease: 'power3.out',
      })

      // Cards appear one by one
      gsap.to('.about-card', {
        opacity: 1,
        y: 0,
        duration: 0.5,
        delay: 0.4,
        stagger: 0.15,
        ease: 'power2.out',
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
      onEnter: runAboutAnimation,
      onEnterBack: runAboutAnimation
    })

    return () => {
      trigger.kill()
    }
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/50"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="about-title text-4xl sm:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
          About Me
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Background */}
          <div className="about-background">
            <h3 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Background</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
             I’m an AI/ML-focused full-stack developer with experience in designing and deploying data-driven applications.
              My journey began with exploring how models learn and adapt, and it has evolved into crafting scalable, 
              high-performance systems paired with thoughtful user experiences.
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              I believe in writing clean, maintainable code and staying up-to-date with the
              latest technologies. When I'm not coding, you can find me exploring new frameworks,
              contributing to open source, or sharing knowledge with the developer community.
            </p>
          </div>

          {/* Skills */}
          <div className="about-skills">
            <h3 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Skills & Technologies</h3>
            <div className="space-y-4">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category}>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">{skillGroup.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="about-cards-container grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon
            return (
              <div
                key={index}
                className="about-card group p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 border border-gray-200 dark:border-gray-700"
              >
                <div className="relative mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary-500/30 transition-all duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6 text-white group-hover:animate-pulse" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-purple-600/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {highlight.description}
                </p>
                <div className="absolute top-4 right-4 w-2 h-2 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 w-8 h-0.5 bg-gradient-to-r from-primary-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}