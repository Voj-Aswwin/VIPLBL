// Audio utility for generating sounds using Web Audio API
// This creates Duolingo-like sound effects without needing audio files

class AudioManager {
  private audioContext: AudioContext | null = null
  private isMuted: boolean = false
  private volume: number = 0.3

  constructor() {
    if (typeof window !== 'undefined') {
      // Initialize audio context on user interaction
      this.initializeAudioContext()
    }
  }

  private initializeAudioContext() {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    } catch (e) {
      console.warn('Web Audio API not supported')
    }
  }

  private ensureAudioContext() {
    if (!this.audioContext) {
      this.initializeAudioContext()
    }
    if (this.audioContext?.state === 'suspended') {
      this.audioContext.resume()
    }
  }

  // Generate a tone with specified frequency, duration, and type
  private playTone(
    frequency: number,
    duration: number,
    type: 'sine' | 'square' | 'sawtooth' | 'triangle' = 'sine',
    volume: number = this.volume
  ) {
    if (this.isMuted) return

    this.ensureAudioContext()
    if (!this.audioContext) return

    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.audioContext.destination)

    oscillator.frequency.value = frequency
    oscillator.type = type

    // Create a pleasant envelope
    const now = this.audioContext.currentTime
    gainNode.gain.setValueAtTime(0, now)
    gainNode.gain.linearRampToValueAtTime(volume, now + 0.01)
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration)

    oscillator.start(now)
    oscillator.stop(now + duration)
  }

  // Play a chord (multiple frequencies simultaneously)
  private playChord(frequencies: number[], duration: number, type: 'sine' | 'square' | 'sawtooth' | 'triangle' = 'sine') {
    if (this.isMuted || !this.audioContext) return

    this.ensureAudioContext()
    if (!this.audioContext) return

    frequencies.forEach((freq, index) => {
      setTimeout(() => {
        this.playTone(freq, duration, type, this.volume * 0.5)
      }, index * 20)
    })
  }

  // Correct answer sound - cheerful, ascending tones (Duolingo style)
  playCorrect() {
    if (this.isMuted) return
    
    this.ensureAudioContext()
    if (!this.audioContext) return

    // Play a pleasant ascending sequence
    const frequencies = [523.25, 659.25, 783.99] // C5, E5, G5 (C major chord)
    frequencies.forEach((freq, index) => {
      setTimeout(() => {
        this.playTone(freq, 0.2, 'sine', this.volume * 0.4)
      }, index * 100)
    })

    // Add a celebratory higher tone
    setTimeout(() => {
      this.playTone(1046.5, 0.15, 'sine', this.volume * 0.5) // C6
    }, 300)
  }

  // Incorrect answer sound - gentle descending tone
  playIncorrect() {
    if (this.isMuted) return
    
    this.ensureAudioContext()
    if (!this.audioContext) return

    // Play a gentle descending tone
    this.playTone(392, 0.3, 'sine', this.volume * 0.3) // G4
    setTimeout(() => {
      this.playTone(349.23, 0.25, 'sine', this.volume * 0.25) // F4
    }, 100)
  }

  // Progress sound - positive chime
  playProgress() {
    if (this.isMuted) return
    
    this.ensureAudioContext()
    if (!this.audioContext) return
    
    const frequencies = [523.25, 659.25] // C5, E5
    this.playChord(frequencies, 0.15, 'sine')
  }

  // Completion sound - celebratory chord progression
  playCompletion() {
    if (this.isMuted) return

    this.ensureAudioContext()
    if (!this.audioContext) return

    // Play a celebratory chord progression
    const chords = [
      [523.25, 659.25, 783.99], // C major
      [659.25, 783.99, 987.77], // E major
      [523.25, 659.25, 783.99], // C major
    ]

    chords.forEach((chord, index) => {
      setTimeout(() => {
        chord.forEach((freq, freqIndex) => {
          setTimeout(() => {
            this.playTone(freq, 0.3, 'sine', this.volume * 0.3)
          }, freqIndex * 30)
        })
      }, index * 200)
    })
  }

  // Button click sound
  playClick() {
    if (this.isMuted) return
    
    this.ensureAudioContext()
    if (!this.audioContext) return
    
    this.playTone(800, 0.1, 'sine', this.volume * 0.2)
  }

  // Toggle mute
  toggleMute() {
    this.isMuted = !this.isMuted
    return this.isMuted
  }

  setMuted(muted: boolean) {
    this.isMuted = muted
  }

  isAudioMuted() {
    return this.isMuted
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume))
  }

  getVolume() {
    return this.volume
  }
}

// Export singleton instance
export const audioManager = new AudioManager()

