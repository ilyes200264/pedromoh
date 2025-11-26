'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, Code, Users } from 'lucide-react'

const findings = {
  ux: {
    title: 'User Experience & UI',
    icon: Users,
    items: [
      'Confusing navigation with sections that look similar.',
      'Regional filters unclear (only Ottawa works correctly).',
      'Product pages underutilized (photos, countdown, trust elements).',
      'Lack of social proof (reviews, activity, number of auctions).',
      'Visual consistency needs improvement (spacing, hierarchy, typography).',
    ],
  },
  tech: {
    title: 'Tech / SEO & Business',
    icon: Code,
    items: [
      'Regional filters and sitemap need fixing for better indexing.',
      'Regional pages / categories underutilized for SEO.',
      'No advanced notification system (SMS, automations).',
      'Product recommendations limited or absent.',
      'Limited access to modern features (AI, personalization, gamification).',
    ],
  },
}

export default function QuickFindings() {
  const titleRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    import('@/lib/gsap').then(({ gsap }) => {
      const ctx = gsap.context(() => {
        if (titleRef.current) {
          gsap.fromTo(
            titleRef.current,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              scrollTrigger: {
                trigger: titleRef.current,
                start: 'top 80%',
                end: 'top 50%',
                toggleActions: 'play none none none',
              },
              ease: 'power3.out',
            }
          )
        }

        if (cardsRef.current) {
          gsap.fromTo(
            cardsRef.current.children,
            {
              opacity: 0,
              y: 60,
              rotationX: -15,
            },
            {
              opacity: 1,
              y: 0,
              rotationX: 0,
              duration: 0.8,
              stagger: 0.2,
              scrollTrigger: {
                trigger: cardsRef.current,
                start: 'top 75%',
                end: 'top 50%',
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
    <section id="key-issues" className="section-padding bg-white">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-8">
          <span className="inline-block px-4 py-1 text-sm font-medium text-primary-600 bg-primary-50 border border-primary-200 rounded-full mb-4">
            Quick Version – More Details Below
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Quick Findings
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The audit is based on a first pass of the production site.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-2 gap-6 md:gap-8 mt-12">
          {Object.entries(findings).map(([key, finding]) => {
            const Icon = finding.icon
            return (
              <motion.div
                key={key}
                className="bg-gray-50 rounded-xl p-6 md:p-8 border border-gray-200 hover:shadow-lg transition-shadow"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-primary-100 rounded-lg mr-4">
                    <Icon className="text-primary-600" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{finding.title}</h3>
                </div>
                <ul className="space-y-3">
                  {finding.items.map((item, index) => (
                    <li key={index} className="flex items-start text-gray-700">
                      <AlertCircle
                        size={18}
                        className="text-amber-500 mr-3 mt-0.5 flex-shrink-0"
                      />
                      <span className="text-sm md:text-base">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
