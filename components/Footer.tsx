'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="container-custom">
        <div className="text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} Audit BidBid.ca – Prototype d'audit non officiel
          </p>
          <p className="text-xs mt-2 text-gray-500">
            Ce document est un prototype d'audit et ne constitue pas une analyse officielle.
          </p>
        </div>
      </div>
    </footer>
  )
}

