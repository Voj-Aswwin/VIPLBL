'use client'

import { motion } from 'framer-motion'
import { NewsSlide as NewsSlideType } from '@/types/game'

interface NewsSlideProps {
  slide: NewsSlideType
  onNext: () => void
}

export default function NewsSlide({ slide, onNext }: NewsSlideProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl shadow-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl">📰</span>
          <h2 className="text-2xl md:text-3xl font-bold">Today's Business News</h2>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <div className="mb-6">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            {slide.headline}
          </h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            {slide.summary}
          </p>
        </div>

        {/* Key Points */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-6">
          <h4 className="font-semibold text-lg text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-2xl">🔑</span>
            Key Points
          </h4>
          <ul className="space-y-2">
            {slide.keyPoints.map((point, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3 text-gray-700"
              >
                <span className="text-primary-600 font-bold mt-1">•</span>
                <span>{point}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Continue Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onClick={onNext}
          className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xl font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          Let's Understand This News →
        </motion.button>
      </div>
    </motion.div>
  )
}


