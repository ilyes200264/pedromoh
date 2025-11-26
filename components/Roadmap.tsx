'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { roadmapPhases } from '@/data/features'
import { RoadmapPhase } from '@/types'
import { Clock, TrendingUp, Layers } from 'lucide-react'


const getImpactColor = (impact: string) => {
  switch (impact) {
    case 'High':
      return 'bg-green-100 text-green-700 border-green-200'
    case 'Medium':
      return 'bg-amber-100 text-amber-700 border-amber-200'
    case 'Low':
      return 'bg-gray-100 text-gray-700 border-gray-200'
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200'
  }
}

const getComplexityColor = (complexity: string) => {
  switch (complexity) {
    case 'High':
      return 'bg-red-100 text-red-700 border-red-200'
    case 'Medium':
      return 'bg-amber-100 text-amber-700 border-amber-200'
    case 'Low':
      return 'bg-green-100 text-green-700 border-green-200'
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200'
  }
}

function PhaseCard({ phase }: { phase: RoadmapPhase }) {
  return (
    <motion.div
      className="bg-white rounded-xl p-6 md:p-8 border border-gray-200 hover:shadow-lg transition-all duration-300"
      whileHover={{ y: -4 }}
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-2xl font-bold text-gray-900">{phase.title}</h3>
        <div className="flex gap-2">
          <span
            className={`px-3 py-1 text-xs font-medium rounded-full border ${getImpactColor(
              phase.impact
            )}`}
          >
            Impact: {phase.impact}
          </span>
          <span
            className={`px-3 py-1 text-xs font-medium rounded-full border ${getComplexityColor(
              phase.complexity
            )}`}
          >
            Complexity: {phase.complexity}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-6 text-sm text-gray-600">
        <Clock size={16} />
        <span className="font-medium">Estimated Duration: {phase.duration}</span>
      </div>

      <ul className="space-y-3">
        {phase.items.map((item, index) => (
          <li key={index} className="flex items-start">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center mr-3 mt-0.5">
              <span className="text-primary-600 text-xs font-semibold">{index + 1}</span>
            </div>
            <span className="text-sm text-gray-700">{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function Roadmap() {
  const titleRef = useRef<HTMLDivElement>(null)
  const phasesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    import('@/lib/gsap').then(({ gsap }) => {
      const ctx = gsap.context(() => {
        if (titleRef.current) {
          gsap.fromTo(
            titleRef.current,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              scrollTrigger: {
                trigger: titleRef.current,
                start: 'top 80%',
                toggleActions: 'play none none none',
              },
              ease: 'power3.out',
            }
          )
        }

        if (phasesRef.current) {
          gsap.fromTo(
            phasesRef.current.children,
            {
              opacity: 0,
              x: -100,
              rotationY: -20,
            },
            {
              opacity: 1,
              x: 0,
              rotationY: 0,
              duration: 0.9,
              stagger: 0.3,
              scrollTrigger: {
                trigger: phasesRef.current,
                start: 'top 70%',
                toggleActions: 'play none none none',
              },
              ease: 'power3.out',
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
    <section id="roadmap" className="section-padding bg-white">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Proposed Roadmap
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Phasing of work for progressive and structured implementation.
          </p>
        </div>

        <div ref={phasesRef} className="space-y-8">
          {roadmapPhases.map((phase) => (
            <PhaseCard key={phase.id} phase={phase} />
          ))}
        </div>
      </div>
    </section>
  )
}

