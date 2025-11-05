'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { audioManager } from '@/utils/audio'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-50 via-primary-100 to-success-50 p-4">
      <div className="max-w-6xl mx-auto py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-primary-600 mb-4">
            🎯 Business Literacy
          </h1>
          <p className="text-xl text-gray-700 mb-2">
            Learn business concepts through interactive games
          </p>
          <p className="text-lg text-gray-600">
            Master the news that matters through hands-on experience
          </p>
        </motion.div>

        {/* Course Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Scapia Course */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-shadow duration-300"
          >
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl">✈️</span>
                <h2 className="text-2xl font-bold">The $40M Decision</h2>
              </div>
              <p className="text-white/90 text-sm">
                What would you do with $40 million?
              </p>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-4 leading-relaxed">
                Step into the shoes of Scapia's CXO. You've just secured $40 million in Series B funding. 
                Learn about venture capital, strategic fund allocation, and growth-stage decisions through 
                real-world scenarios.
              </p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-primary-600">✓</span>
                  <span>Understanding Series B funding</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-primary-600">✓</span>
                  <span>Strategic capital deployment</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-primary-600">✓</span>
                  <span>Valuation & ownership concepts</span>
                </div>
              </div>
              <Link
                href="/game"
                onClick={() => audioManager.playClick()}
                className="block w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white text-center font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Play as Scapia CXO →
              </Link>
            </div>
          </motion.div>

          {/* Zynk Course */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-shadow duration-300"
          >
            <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl">🌐</span>
                <h2 className="text-2xl font-bold">The Payment Puzzle</h2>
              </div>
              <p className="text-white/90 text-sm">
                How does money move across borders?
              </p>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-4 leading-relaxed">
                Explore Zynk's $5M seed funding story. Learn about cross-border payments, 
                just-in-time liquidity, and infrastructure businesses through interactive games 
                that teach systems thinking.
              </p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-purple-600">✓</span>
                  <span>Cross-border payment infrastructure</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-purple-600">✓</span>
                  <span>Systems thinking & network effects</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-purple-600">✓</span>
                  <span>Interactive liquidity management games</span>
                </div>
              </div>
              <Link
                href="/zynk"
                onClick={() => audioManager.playClick()}
                className="block w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white text-center font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Solve the Payment Puzzle →
              </Link>
            </div>
          </motion.div>

          {/* Spacewood Course */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-shadow duration-300"
          >
            <div className="bg-gradient-to-r from-orange-500 to-red-600 p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl">🪑</span>
                <h2 className="text-2xl font-bold">The 29-Year Bet</h2>
              </div>
              <p className="text-white/90 text-sm">
                Why invest in a 30-year-old company?
              </p>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-4 leading-relaxed">
                Explore Spacewood's INR 300 Cr funding. Learn why growth equity backs established companies, 
                how business models create competitive advantages, and why integrated manufacturing beats 
                asset-light models.
              </p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-orange-600">✓</span>
                  <span>Growth equity vs venture capital</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-orange-600">✓</span>
                  <span>Business model competitive advantages</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-orange-600">✓</span>
                  <span>Market dynamics & timing</span>
                </div>
              </div>
              <Link
                href="/spacewood"
                onClick={() => audioManager.playClick()}
                className="block w-full bg-gradient-to-r from-orange-500 to-red-600 text-white text-center font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Uncover The Strategy →
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 text-gray-600"
        >
          <p className="text-sm">
            Transform complex business news into actionable understanding
          </p>
        </motion.div>
      </div>
    </main>
  )
}

