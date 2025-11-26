'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { requestedFeatures } from '@/data/features'
import { Feature } from '@/types'


const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'Priority':
      return 'bg-red-50 text-red-700 border-red-200'
    case 'Important':
      return 'bg-amber-50 text-amber-700 border-amber-200'
    default:
      return 'bg-gray-50 text-gray-700 border-gray-200'
  }
}

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    Notification: 'bg-blue-100 text-blue-700',
    SEO: 'bg-green-100 text-green-700',
    Logistics: 'bg-purple-100 text-purple-700',
    UX: 'bg-pink-100 text-pink-700',
    AI: 'bg-indigo-100 text-indigo-700',
    Business: 'bg-orange-100 text-orange-700',
    Automation: 'bg-teal-100 text-teal-700',
  }
  return colors[category] || 'bg-gray-100 text-gray-700'
}

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <motion.div
      className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 h-full flex flex-col"
      whileHover={{ y: -4 }}
    >
      <div className="flex items-start justify-between mb-3">
        <span
          className={`px-3 py-1 text-xs font-medium rounded-full ${getCategoryColor(
            feature.category
          )}`}
        >
          {feature.category}
        </span>
        {feature.priority !== 'Standard' && (
          <span
            className={`px-3 py-1 text-xs font-medium rounded-full border ${getPriorityColor(
              feature.priority
            )}`}
          >
            {feature.priority}
          </span>
        )}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.name}</h3>
      <p className="text-sm text-gray-600 flex-grow">{feature.description}</p>
    </motion.div>
  )
}

export default function RequestedFeatures() {
  const titleRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    import('@/lib/gsap').then(({ gsap }) => {
      const ctx = gsap.context(() => {
        if (titleRef.current) {
          gsap.fromTo(
            titleRef.current,
            { opacity: 0, scale: 0.9 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.8,
              scrollTrigger: {
                trigger: titleRef.current,
                start: 'top 80%',
                toggleActions: 'play none none none',
              },
              ease: 'power2.out',
            }
          )
        }

        if (cardsRef.current) {
          gsap.fromTo(
            cardsRef.current.children,
            {
              opacity: 0,
              y: 50,
              scale: 0.8,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
              stagger: {
                amount: 0.8,
                from: 'start',
              },
              scrollTrigger: {
                trigger: cardsRef.current,
                start: 'top 75%',
                toggleActions: 'play none none none',
              },
              ease: 'back.out(1.2)',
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
    <section id="requested-features" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What You Requested
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The following features come directly from your client brief.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {requestedFeatures.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  )
}

