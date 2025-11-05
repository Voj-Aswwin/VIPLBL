'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { InteractiveGameSlide } from '@/types/game'
import { audioManager } from '@/utils/audio'

interface InteractiveGameProps {
  slide: InteractiveGameSlide
  onNext: () => void
  onScore?: (points: number) => void
}

export default function InteractiveGame({ slide, onNext, onScore }: InteractiveGameProps) {
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [simulationResult, setSimulationResult] = useState<string>('')

  const handleChoice = (choiceId: string, isOptimal: boolean) => {
    if (selectedChoice) return
    
    setSelectedChoice(choiceId)
    setShowResult(true)
    
    // Play feedback sound
    if (isOptimal) {
      audioManager.playCorrect()
      onScore?.(1)
    } else {
      audioManager.playIncorrect()
    }
    
    // Show simulation result
    const choice = slide.choices.find(c => c.id === choiceId)
    if (choice) {
      setSimulationResult(choice.consequence)
    }
  }

  const handleContinue = () => {
    audioManager.playClick()
    onNext()
  }

  const getGameIcon = () => {
    switch (slide.gameType) {
      case 'liquidity':
        return '💧'
      case 'payment-flow':
        return '🌐'
      case 'decision':
        return '⚖️'
      case 'system-map':
        return '🗺️'
      default:
        return '🎮'
    }
  }

  const getGameColor = () => {
    switch (slide.gameType) {
      case 'liquidity':
        return 'from-blue-500 to-cyan-600'
      case 'payment-flow':
        return 'from-purple-500 to-pink-600'
      case 'decision':
        return 'from-orange-500 to-red-600'
      case 'system-map':
        return 'from-green-500 to-emerald-600'
      default:
        return 'from-primary-500 to-primary-600'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl shadow-2xl overflow-hidden"
    >
      {/* Header */}
      <div className={`bg-gradient-to-r ${getGameColor()} text-white p-6`}>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl">{getGameIcon()}</span>
          <h2 className="text-2xl md:text-3xl font-bold">{slide.title}</h2>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <div className="mb-6">
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            {slide.description}
          </p>
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-2xl p-4">
            <p className="text-gray-800 font-medium italic">
              {slide.scenario}
            </p>
          </div>
        </div>

        {/* Interactive Choices */}
        <div className="space-y-3 mb-6">
          {slide.choices.map((choice, index) => {
            const isSelected = selectedChoice === choice.id
            const isOptimal = choice.isOptimal
            const showFeedback = showResult

            let bgColor = 'bg-white hover:bg-gray-50'
            let borderColor = 'border-gray-200'
            let textColor = 'text-gray-800'

            if (showFeedback) {
              if (isSelected && isOptimal) {
                bgColor = 'bg-success-100'
                borderColor = 'border-success-500'
                textColor = 'text-success-800'
              } else if (isSelected && !isOptimal) {
                bgColor = 'bg-red-100'
                borderColor = 'border-red-500'
                textColor = 'text-red-800'
              } else if (!isSelected && isOptimal) {
                bgColor = 'bg-success-50'
                borderColor = 'border-success-300'
                textColor = 'text-success-700'
              }
            }

            return (
              <motion.button
                key={choice.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={!showFeedback ? { scale: 1.02 } : {}}
                whileTap={!showFeedback ? { scale: 0.98 } : {}}
                onClick={() => handleChoice(choice.id, isOptimal || false)}
                disabled={showFeedback}
                className={`w-full ${bgColor} ${borderColor} ${textColor} border-2 rounded-xl p-4 text-left transition-all duration-200 ${
                  showFeedback ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
                    showFeedback && isOptimal ? 'bg-success-500 text-white' :
                    showFeedback && isSelected && !isOptimal ? 'bg-red-500 text-white' :
                    'bg-gray-200 text-gray-600'
                  }`}>
                    {showFeedback && isOptimal ? '✓' : String.fromCharCode(65 + index)}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-lg mb-1">{choice.label}</div>
                    <div className="text-sm opacity-80">{choice.action}</div>
                  </div>
                  {showFeedback && isOptimal && (
                    <span className="text-2xl">🎯</span>
                  )}
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Simulation Result */}
        <AnimatePresence>
          {showResult && simulationResult && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-6 mb-6"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">📊</span>
                <div>
                  <h4 className="font-semibold text-lg text-gray-800 mb-2">System Impact:</h4>
                  <p className="text-gray-700 leading-relaxed">{simulationResult}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Explanation & System Insight */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4 mb-6"
            >
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">💡</span>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-800 mb-2">Key Learning:</h4>
                    <p className="text-gray-700 leading-relaxed">{slide.explanation}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">🧠</span>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-800 mb-2">Systems Thinking:</h4>
                    <p className="text-gray-700 leading-relaxed">{slide.systemInsight}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Continue Button */}
        {showResult && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={handleContinue}
            className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xl font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Continue →
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}

