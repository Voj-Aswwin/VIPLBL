'use client'

import { motion } from 'framer-motion'
import { InfoSlide as InfoSlideType } from '@/types/game'
import { audioManager } from '@/utils/audio'

interface InfoSlideProps {
  slide: InfoSlideType
  onNext: () => void
}

export default function InfoSlide({ slide, onNext }: InfoSlideProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl shadow-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-success-500 to-success-600 text-white p-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl">💡</span>
          <h2 className="text-2xl md:text-3xl font-bold">{slide.title}</h2>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <div className="mb-6">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            {slide.content}
          </p>
        </div>

        {/* Analogy */}
        {slide.analogy && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-2xl p-6 mb-6"
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl">🔍</span>
              <div>
                <h4 className="font-semibold text-lg text-gray-800 mb-2">Think of it like this:</h4>
                <p className="text-gray-700 leading-relaxed italic">{slide.analogy}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Framework */}
        {slide.framework && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl p-6 mb-6"
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl">📊</span>
              <div>
                <h4 className="font-semibold text-lg text-gray-800 mb-2">Simple Framework:</h4>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{slide.framework}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Visual/Example */}
        {slide.visual && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-2xl p-6 mb-6"
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl">📈</span>
              <div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{slide.visual}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Continue Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={() => {
            audioManager.playClick()
            onNext()
          }}
          className="w-full bg-gradient-to-r from-success-500 to-success-600 text-white text-xl font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          Got it! Continue →
        </motion.button>
      </div>
    </motion.div>
  )
}


