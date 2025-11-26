'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { additionalOpportunities } from '@/data/features'
import { Opportunity } from '@/types'

const categories: Array<'UX & Conversion' | 'Business & Monetization' | 'AI & Automation'> = [
  'UX & Conversion',
  'Business & Monetization',
  'AI & Automation',
]


function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  return (
    <motion.div
      className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300"
      whileHover={{ y: -4 }}
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{opportunity.title}</h3>
      <p className="text-sm text-gray-600">{opportunity.description}</p>
    </motion.div>
  )
}

export default function AdditionalOpportunities() {
  const [activeTab, setActiveTab] = useState<
    'UX & Conversion' | 'Business & Monetization' | 'AI & Automation'
  >('UX & Conversion')

  const titleRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  const filteredOpportunities = additionalOpportunities.filter(
    (opp) => opp.category === activeTab
  )

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    import('@/lib/gsap').then(({ gsap }) => {
      const ctx = gsap.context(() => {
        if (titleRef.current) {
          gsap.fromTo(
            titleRef.current,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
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
      })

      return () => {
        ctx.revert()
      }
    })
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    import('@/lib/gsap').then(({ gsap }) => {
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          {
            opacity: 0,
            y: 40,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'back.out(1.4)',
          }
        )
      }
    })
  }, [activeTab])

  return (
    <section id="opportunities" className="section-padding bg-white">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Additional Opportunities
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            These additional ideas will help strengthen BidBid's position against its competitors.
          </p>
        </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === category
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>

          {/* Content */}
          <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOpportunities.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
      </div>
    </section>
  )
}

