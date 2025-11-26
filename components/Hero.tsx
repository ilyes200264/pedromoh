'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react'
import { keyMetrics } from '@/data/features'


const getScoreColor = (score: string) => {
  switch (score) {
    case 'Strong potential':
      return 'text-green-600 bg-green-50 border-green-200'
    case 'Good':
      return 'text-blue-600 bg-blue-50 border-blue-200'
    case 'Need improvement':
      return 'text-amber-600 bg-amber-50 border-amber-200'
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200'
  }
}

const getScoreIcon = (score: string) => {
  switch (score) {
    case 'Strong potential':
      return <TrendingUp size={16} />
    case 'Good':
      return <CheckCircle size={16} />
    case 'Need improvement':
      return <AlertCircle size={16} />
    default:
      return null
  }
}

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const metricsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    import('@/lib/gsap').then(({ gsap }) => {
      const ctx = gsap.context(() => {
        // Animation du titre avec split text effect
        if (titleRef.current) {
          gsap.fromTo(
            titleRef.current,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power3.out',
            }
          )
        }

        // Animation du sous-titre
        if (subtitleRef.current) {
          gsap.fromTo(
            subtitleRef.current,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: 0.3,
              ease: 'power2.out',
            }
          )
        }

        // Animation des boutons
        if (buttonsRef.current) {
          gsap.fromTo(
            buttonsRef.current.children,
            { opacity: 0, y: 20, scale: 0.9 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
              delay: 0.6,
              stagger: 0.1,
              ease: 'back.out(1.7)',
            }
          )
        }

        // Animation de la carte avec rotation subtile
        if (cardRef.current) {
          gsap.fromTo(
            cardRef.current,
            { opacity: 0, y: 40, rotationY: -10 },
            {
              opacity: 1,
              y: 0,
              rotationY: 0,
              duration: 1,
              delay: 0.4,
              ease: 'power3.out',
            }
          )
        }

        // Animation des métriques avec stagger
        if (metricsRef.current) {
          gsap.fromTo(
            metricsRef.current.children,
            { opacity: 0, y: 30, scale: 0.8 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.5,
              delay: 1,
              stagger: 0.1,
              ease: 'elastic.out(1, 0.5)',
            }
          )
        }
      })

      return () => {
        ctx.revert()
      }
    })
  }, [])

  return (
    <section id="overview" className="pt-24 md:pt-32 pb-12 md:pb-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Left Column - Main Content */}
          <div className="space-y-6">
            <h1
              ref={titleRef}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
            >
              UX, Features & Strategy Audit –{' '}
              <span className="text-primary-600">BidBid.ca</span>
            </h1>

            <p
              ref={subtitleRef}
              className="text-lg md:text-xl text-gray-600 leading-relaxed"
            >
              I was contacted to audit the UI/UX and features of BidBid.ca and propose
              improvements compared to competitors like Maxx.ca and TheStockRoom.ca.
            </p>

            <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.a
                href="#key-issues"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Audit Summary
                <ArrowRight className="ml-2" size={20} />
              </motion.a>
              <motion.a
                href="#roadmap"
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-medium hover:bg-primary-50 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Discover the Roadmap
                <ArrowRight className="ml-2" size={20} />
              </motion.a>
            </div>
          </div>

          {/* Right Column - Audit Card */}
          <div ref={cardRef}>
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Current Site Version
                  </h3>
                  <p className="text-sm text-gray-600">
                    Analysis based on a first pass of the production site
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm font-medium text-gray-700 mb-2">Audit Scope:</p>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li className="flex items-center">
                      <CheckCircle size={14} className="mr-2 text-primary-600" />
                      UI/UX
                    </li>
                    <li className="flex items-center">
                      <CheckCircle size={14} className="mr-2 text-primary-600" />
                      Features
                    </li>
                    <li className="flex items-center">
                      <CheckCircle size={14} className="mr-2 text-primary-600" />
                      SEO
                    </li>
                    <li className="flex items-center">
                      <CheckCircle size={14} className="mr-2 text-primary-600" />
                      Automation
                    </li>
                    <li className="flex items-center">
                      <CheckCircle size={14} className="mr-2 text-primary-600" />
                      AI
                    </li>
                  </ul>
                </div>

                <div className="pt-4">
                  <span className="inline-block px-3 py-1 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-full">
                    Audit Prototype – Unofficial
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Strip */}
        <div ref={metricsRef} className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {keyMetrics.map((metric) => (
            <motion.div
              key={metric.id}
              className={`p-4 rounded-lg border ${getScoreColor(metric.score)}`}
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium">{metric.label}</p>
                {getScoreIcon(metric.score)}
              </div>
              <p className="text-xs opacity-80">{metric.score}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

