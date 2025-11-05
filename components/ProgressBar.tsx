'use client'

import { motion } from 'framer-motion'

interface ProgressBarProps {
  progress: number
  score: number
  total: number
  knowledgePoints?: number
  showKnowledgePoints?: boolean
}

export default function ProgressBar({ progress, score, total, knowledgePoints, showKnowledgePoints }: ProgressBarProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-4">
          <div className="text-2xl">🌐</div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Exploring Cross-Border Payments</h3>
            <p className="text-sm text-gray-600">Understanding Zynk's Innovation</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          {showKnowledgePoints && (
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-600">{knowledgePoints || 100}</div>
              <div className="text-xs text-gray-500">Knowledge Points</div>
            </div>
          )}
          <div className="text-right">
            <div className="text-2xl font-bold text-primary-600">{score}/{total}</div>
            <div className="text-xs text-gray-500">Score</div>
          </div>
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-primary-500 via-success-500 to-primary-600 rounded-full"
        />
      </div>
      <div className="text-xs text-gray-500 mt-2 text-center">
        {Math.round(progress)}% Complete
      </div>
    </div>
  )
}


