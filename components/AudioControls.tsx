'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { audioManager } from '@/utils/audio'

export default function AudioControls() {
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    // Check if user has muted before
    const savedMuteState = localStorage.getItem('audioMuted')
    if (savedMuteState === 'true') {
      audioManager.setMuted(true)
      setIsMuted(true)
    }
  }, [])

  const handleToggle = () => {
    const newMutedState = audioManager.toggleMute()
    setIsMuted(newMutedState)
    localStorage.setItem('audioMuted', newMutedState.toString())
    
    // Play a click sound when unmuting
    if (!newMutedState) {
      setTimeout(() => {
        audioManager.playClick()
      }, 100)
    }
  }

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleToggle}
      className="fixed top-4 right-4 z-50 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200"
      aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
      title={isMuted ? 'Unmute audio' : 'Mute audio'}
    >
      {isMuted ? (
        <svg
          className="w-6 h-6 text-gray-600"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          <path d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
        </svg>
      ) : (
        <svg
          className="w-6 h-6 text-primary-600"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        </svg>
      )}
    </motion.button>
  )
}


