'use client'

import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, MapPin, Phone, Send, FileText, Download, Eye } from 'lucide-react'


gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState('')
  const [showResumeOptions, setShowResumeOptions] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    
    // Create mailto link with form data
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`)
    const body = encodeURIComponent(
      `Hi Jetri,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\nBest regards,\n${formData.name}`
    )
    const mailtoLink = `mailto:jetrivyas1306@gmail.com?subject=${subject}&body=${body}`
    
    // Open email client
    window.location.href = mailtoLink
    
    // Show success message and reset form
    setTimeout(() => {
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus(''), 3000)
    }, 500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // Animation function
  const runContactAnimation = () => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // Reset all elements first
      gsap.set('.contact-title, .contact-info-left, .contact-form-right', {
        opacity: 0,
        x: 0,
        y: 30
      })

      // Title animation
      gsap.to('.contact-title', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.1
      })

      // Contact information from left
      gsap.to('.contact-info-left', {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out',
      })

      // Contact form from right
      gsap.to('.contact-form-right', {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.8,
        delay: 0.3,
        ease: 'power3.out',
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
      onEnter: runContactAnimation,
      onEnterBack: runContactAnimation
    })

    return () => {
      trigger.kill()
    }
  }, [])

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="contact-title text-4xl sm:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Have a project in mind? Let's discuss how we can work together to bring your ideas to life.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="contact-info-left">
            <h3 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Let's Connect</h3>
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                <span className="text-gray-600 dark:text-gray-400">jetrivyas1306@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                <span className="text-gray-600 dark:text-gray-400">+91 9313376909</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                <span className="text-gray-600 dark:text-gray-400">India,Gujurat</span>
              </div>
            </div>

            {/* Resume Button */}
            <div className="contact-card relative">
              <div className="group">
                <button
                  onClick={() => setShowResumeOptions(!showResumeOptions)}
                  className="w-full sm:w-64 relative overflow-hidden px-6 py-4 bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600 text-white rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 font-medium flex items-center justify-center gap-2"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-transparent animate-pulse"></div>
                  <FileText className="h-5 w-5" />
                  Resume
                </button>

                {/* Dropdown Options */}
                {showResumeOptions && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-10">
                    <button
                      onClick={() => {
                        window.open('/Resume.png', '_blank')
                        setShowResumeOptions(false)
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-t-lg"
                    >
                      <Eye className="h-4 w-4 text-blue-500" />
                      View Resume
                    </button>
                    <button
                      onClick={() => {
                        const link = document.createElement('a')
                        link.href = '/Resume.png'
                        link.download = 'Jetri-Vyas-Resume.png'
                        link.click()
                        setShowResumeOptions(false)
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-3 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors rounded-b-lg"
                    >
                      <Download className="h-4 w-4 text-green-500" />
                      Download Resume
                    </button>
                  </div>
                )}
              </div>

              {/* Click outside to close */}
              {showResumeOptions && (
                <div
                  className="fixed inset-0 z-0"
                  onClick={() => setShowResumeOptions(false)}
                />
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-right">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 border dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === 'sending' ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
              {status === 'success' && (
                <p className="text-green-600 dark:text-green-400 text-center">
                  Message sent successfully! I'll get back to you soon.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}