'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { QuestionSlide } from '@/types/game'
import { audioManager } from '@/utils/audio'

interface QuestionSlideProps {
  slide: QuestionSlide
  onAnswer: (isCorrect: boolean) => void
  onNext: () => void
}

export default function GameScene({ slide, onAnswer, onNext }: QuestionSlideProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)

  const handleOptionSelect = (optionId: string, isCorrect: boolean) => {
    if (selectedOption) return // Prevent multiple selections
    
    setSelectedOption(optionId)
    onAnswer(isCorrect)
    
    // Play audio feedback
    if (isCorrect) {
      audioManager.playCorrect()
    } else {
      audioManager.playIncorrect()
    }
    
    // Show explanation after a short delay
    setTimeout(() => {
      setShowExplanation(true)
    }, 500)
  }

  const handleContinue = () => {
    setSelectedOption(null)
    setShowExplanation(false)
    onNext()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl shadow-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-warning-500 to-warning-600 text-white p-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl">🎯</span>
          <h2 className="text-2xl md:text-3xl font-bold">{slide.title}</h2>
        </div>
      </div>

      {/* Question */}
      <div className="p-6 md:p-8">
        <div className="bg-primary-50 rounded-2xl p-6 mb-6">
          <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
            {slide.question}
          </h3>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {slide.options.map((option, index) => {
            const isSelected = selectedOption === option.id
            const isCorrect = option.correct
            const showResult = selectedOption !== null

            let bgColor = 'bg-white hover:bg-gray-50'
            let borderColor = 'border-gray-200'
            let textColor = 'text-gray-800'

            if (showResult) {
              if (isSelected && isCorrect) {
                bgColor = 'bg-success-100'
                borderColor = 'border-success-500'
                textColor = 'text-success-800'
              } else if (isSelected && !isCorrect) {
                bgColor = 'bg-red-100'
                borderColor = 'border-red-500'
                textColor = 'text-red-800'
              } else if (!isSelected && isCorrect) {
                bgColor = 'bg-success-50'
                borderColor = 'border-success-300'
                textColor = 'text-success-700'
              }
            }

            return (
              <motion.button
                key={option.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={!showResult ? { scale: 1.02 } : {}}
                whileTap={!showResult ? { scale: 0.98 } : {}}
                onClick={() => handleOptionSelect(option.id, option.correct)}
                disabled={showResult}
                className={`w-full ${bgColor} ${borderColor} ${textColor} border-2 rounded-xl p-4 text-left transition-all duration-200 flex items-center gap-4 ${
                  showResult ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  showResult && isCorrect ? 'bg-success-500 text-white' :
                  showResult && isSelected && !isCorrect ? 'bg-red-500 text-white' :
                  'bg-gray-200 text-gray-600'
                }`}>
                  {showResult && isCorrect ? '✓' : option.id.toUpperCase()}
                </div>
                <span className="text-lg font-medium flex-1">{option.text}</span>
                {showResult && isCorrect && (
                  <span className="text-2xl">🎉</span>
                )}
                {showResult && isSelected && !isCorrect && (
                  <span className="text-2xl">❌</span>
                )}
              </motion.button>
            )
          })}
        </div>

        {/* Explanation */}
        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-6 mb-6"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">💡</span>
                <div>
                  <h4 className="font-semibold text-lg text-gray-800 mb-2">Explanation:</h4>
                  <p className="text-gray-700 leading-relaxed">{slide.explanation}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Continue Button */}
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <button
              onClick={() => {
                audioManager.playClick()
                handleContinue()
              }}
              className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xl font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Continue →
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

