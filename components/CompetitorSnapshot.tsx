'use client'

import { useEffect, useRef } from 'react'
import { competitorFeatures } from '@/data/features'
import { Check, X, Minus } from 'lucide-react'

const getStatusIcon = (status: string) => {
  if (status.includes('Available') || status.includes('Optimized') || status.includes('Present') || status.includes('Established') || status.includes('Modern')) {
    return <Check className="text-green-600" size={18} />
  }
  if (status.includes('Not') || status.includes('Needs') || status.includes('Limited') || status.includes('In development')) {
    return <X className="text-red-500" size={18} />
  }
  return <Minus className="text-gray-400" size={18} />
}

export default function CompetitorSnapshot() {
  const titleRef = useRef<HTMLDivElement>(null)
  const tableRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    // Dynamic import to avoid SSR issues
    import('@/lib/gsap').then(({ gsap }) => {
      const ctx = gsap.context(() => {
        if (titleRef.current) {
          gsap.fromTo(
            titleRef.current,
            { opacity: 0, scale: 0.95 },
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

        if (tableRef.current) {
          const rows = tableRef.current.querySelectorAll('tbody tr')
          gsap.fromTo(
            rows,
            {
              opacity: 0,
              x: -50,
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.6,
              stagger: 0.05,
              scrollTrigger: {
                trigger: tableRef.current,
                start: 'top 75%',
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

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Positioning vs. Maxx.ca and TheStockRoom.ca
          </h2>
          <p className="text-sm text-gray-500 mt-4">
            This is a qualitative snapshot based on strategic analysis, not official data.
          </p>
        </div>

        <div ref={tableRef} className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden min-w-full">
            <table className="w-full min-w-[600px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Feature
                  </th>
                  <th className="px-4 md:px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    BidBid
                  </th>
                  <th className="px-4 md:px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Maxx.ca
                  </th>
                  <th className="px-4 md:px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    TheStockRoom.ca
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {competitorFeatures.map((row, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 md:px-6 py-4 text-sm font-medium text-gray-900">
                      {row.feature}
                    </td>
                    <td className="px-4 md:px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {getStatusIcon(row.bidbid)}
                        <span className="text-xs md:text-sm text-gray-700">{row.bidbid}</span>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {getStatusIcon(row.maxx)}
                        <span className="text-xs md:text-sm text-gray-700">{row.maxx}</span>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {getStatusIcon(row.stockroom)}
                        <span className="text-xs md:text-sm text-gray-700">{row.stockroom}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
