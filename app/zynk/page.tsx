'use client'

import { useState, useEffect } from 'react'
import GameScene from '@/components/GameScene'
import InfoSlide from '@/components/InfoSlide'
import NewsSlide from '@/components/NewsSlide'
import InteractiveGame from '@/components/InteractiveGame'
import ProgressBar from '@/components/ProgressBar'
import AudioControls from '@/components/AudioControls'
import { GameState, GameSlide } from '@/types/game'
import { audioManager } from '@/utils/audio'

// Zynk course: Question-first Socratic approach
// News → Explain traditional → Question → Question → Explain solution → Interactive → etc.
const gameSlides: GameSlide[] = [
  // News Overview - Brief
  {
    id: 1,
    type: "news",
    title: "The News",
    headline: "Zynk Raises $5M for Cross-Border Payments",
    summary: "A startup called Zynk just raised $5 million. They're building something that makes cross-border payments instant, without needing pre-funded accounts.",
    keyPoints: [
      "Zynk raised $5 million",
      "Building instant cross-border payments",
      "No pre-funding required"
    ]
  },
  // Info: How traditional payments work (simple)
  {
    id: 2,
    type: "info",
    title: "How Cross-Border Payments Work Today",
    content: "When you send money from one country to another, payment companies need to have money already sitting in the destination country's bank account. This is called 'pre-funding'.",
    visual: "Current Flow:\n\nUS → [Your Money] → India Account\n         (pre-funded)\n\nMoney sits in India account waiting for transactions."
  },
  // Question 1: What's the problem?
  {
    id: 3,
    type: "question",
    title: "Spot the Problem",
    question: "What do you think is the biggest issue with this pre-funding system?",
    options: [
      { id: "a", text: "Money sits idle in accounts, not being used", correct: true },
      { id: "b", text: "It's too fast", correct: false },
      { id: "c", text: "It's too secure", correct: false },
      { id: "d", text: "It works perfectly", correct: false }
    ],
    explanation: "Exactly. The money sits idle - locked up and not working. If a payment company wants to operate in 10 countries, they need $1 million sitting in each country's account. That's $10 million just sitting there, doing nothing."
  },
  // Question 2: Why is this a problem?
  {
    id: 4,
    type: "question",
    title: "Why Does This Matter?",
    question: "Why might locked-up money be a problem for a growing payment business?",
    options: [
      { id: "a", text: "That money could be used for growth, hiring, or new features instead", correct: true },
      { id: "b", text: "It's not really a problem - money is safe", correct: false },
      { id: "c", text: "It makes transactions faster", correct: false },
      { id: "d", text: "It reduces costs", correct: false }
    ],
    explanation: "Right. That locked money could be used elsewhere - expanding to new countries, building new features, hiring talent. When money sits idle, it's not helping the business grow."
  },
  // Info: Zynk's approach (simple)
  {
    id: 5,
    type: "info",
    title: "Zynk's Approach",
    content: "Zynk changes this. Instead of pre-funding accounts, they provide liquidity exactly when it's needed - just in time. Money moves like data moves on the internet - instantly, when required.",
    visual: "Zynk's Flow:\n\nUS → [No Pre-Funding] → Instant Settlement → India\n\nMoney moves when transaction happens, not before."
  },
  // Question 3: How does this solve it?
  {
    id: 6,
    type: "question",
    title: "How This Helps",
    question: "How does Zynk's approach solve the locked money problem?",
    options: [
      { id: "a", text: "Payment companies don't need to lock money upfront - they only use it when needed", correct: true },
      { id: "b", text: "It makes transactions slower", correct: false },
      { id: "c", text: "It requires more money to be locked", correct: false },
      { id: "d", text: "It doesn't solve anything", correct: false }
    ],
    explanation: "Correct. Since money isn't pre-funded, it's freed up. A payment company might need $2 million working capital instead of $14 million locked across 7 countries. That extra $12 million can be used for growth."
  },
  // Info: Seed funding context
  {
    id: 7,
    type: "info",
    title: "Why $5 Million?",
    content: "Zynk raised $5 million in 'seed funding' - this is early-stage investment when a company is just starting. Investors bet on the idea and team potential.",
    visual: "Seed Funding = Early stage\nCompany has product, needs capital to grow"
  },
  // Question 4: Seed funding
  {
    id: 8,
    type: "question",
    title: "Understanding Seed Funding",
    question: "At what stage is a company when it raises seed funding?",
    options: [
      { id: "a", text: "Early stage - has product, needs capital to grow", correct: true },
      { id: "b", text: "Mature company - established and profitable", correct: false },
      { id: "c", text: "About to go public", correct: false },
      { id: "d", text: "Just an idea, no product yet", correct: false }
    ],
    explanation: "Right. Seed funding is for early-stage companies. Zynk has launched (started in April 2025) and is showing strong growth. They need capital to expand to more countries and improve their system."
  },
  // Interactive Game: Liquidity Decision
  {
    id: 9,
    type: "interactive",
    title: "Your Turn: The Expansion Decision",
    gameType: "liquidity",
    description: "You run a payment company processing $10M monthly to India, $5M to UAE, and $3M to Mexico. You want to expand to 5 new countries.",
    scenario: "You have $20 million available. How do you allocate it?",
    choices: [
      {
        id: "a",
        label: "Pre-fund $2M in each country (7 countries)",
        action: "Keep $14M locked across all countries",
        consequence: "$14M sits idle. Only $6M left for growth. Can't expand further without more capital.",
        isOptimal: false
      },
      {
        id: "b",
        label: "Use instant settlement (like Zynk)",
        action: "Only deploy money when transactions happen",
        consequence: "Need only $2M working capital. $18M freed up for growth, hiring, new features. Can expand faster.",
        isOptimal: true
      },
      {
        id: "c",
        label: "Only fund India ($10M)",
        action: "Focus on biggest market, ignore others",
        consequence: "Can serve India but miss opportunities in other markets. Limited growth.",
        isOptimal: false
      }
    ],
    explanation: "The instant settlement approach frees up most of your capital. Instead of $14M sitting idle, you only need $2M working capital. That extra $12M can drive growth.",
    systemInsight: "When capital moves faster, businesses can grow faster. The same money can be used multiple times - for expansion, features, hiring. This is why infrastructure improvements matter."
  },
  // Info: Atomic settlement (simple)
  {
    id: 10,
    type: "info",
    title: "How It Works Technically",
    content: "Zynk uses something called 'atomic settlement' - both sides of a transaction happen at the same time. Either both succeed or both fail. No risk of money getting stuck.",
    visual: "Atomic = Simultaneous\n\nSender pays AND receiver gets = Same moment\n\nNo intermediate waiting state"
  },
  // Question 5: Atomic settlement
  {
    id: 11,
    type: "question",
    title: "Why Atomic Settlement?",
    question: "Why is atomic settlement important for cross-border payments?",
    options: [
      { id: "a", text: "It ensures both sides complete together - no risk of one side failing while the other succeeds", correct: true },
      { id: "b", text: "It makes transactions slower", correct: false },
      { id: "c", text: "It requires more pre-funding", correct: false },
      { id: "d", text: "It's not important", correct: false }
    ],
    explanation: "Correct. Atomic settlement prevents the risk of money leaving one account but not arriving in another - both happen together or not at all. This makes instant payments safe."
  },
  // Info: India context (simple)
  {
    id: 12,
    type: "info",
    title: "Why India Matters",
    content: "India receives more money from abroad than any other country - over $135 billion annually. Faster, cheaper payments have huge impact at this scale.",
    visual: "India = World's #1 remittance recipient\n$135B+ annually\nSmall improvements = Big impact"
  },
  // Question 6: Why infrastructure matters
  {
    id: 13,
    type: "question",
    title: "Scale Impact",
    question: "Why does infrastructure improvement matter more in India than smaller markets?",
    options: [
      { id: "a", text: "Small improvements affect millions of people and billions of dollars", correct: true },
      { id: "b", text: "It doesn't matter more", correct: false },
      { id: "c", text: "India has fewer transactions", correct: false },
      { id: "d", text: "Infrastructure is less important there", correct: false }
    ],
    explanation: "Exactly. When you're processing $135 billion annually, even a 1% improvement affects over $1 billion. Infrastructure improvements create compounding value at scale."
  },
  // Interactive Game: Payment Routing
  {
    id: 14,
    type: "interactive",
    title: "Your Turn: Choose Your Infrastructure",
    gameType: "payment-flow",
    description: "You're processing a $1000 payment from US to India. Choose your approach.",
    scenario: "A customer wants instant transfer. You can use traditional system (pre-funded, slower) or instant rails (no pre-funding, faster).",
    choices: [
      {
        id: "a",
        label: "Traditional: Pre-fund, charge $25",
        action: "Use established system with locked capital",
        consequence: "Takes 3-5 days. Customer unhappy. $1000 locked in India. Can't scale easily.",
        isOptimal: false
      },
      {
        id: "b",
        label: "Instant Rails: No pre-funding, charge $10",
        action: "Use instant settlement system",
        consequence: "Completes in seconds. Customer happy. No capital locked. Can process more transactions with same capital.",
        isOptimal: true
      },
      {
        id: "c",
        label: "Use both - large via traditional, small via instant",
        action: "Hybrid approach based on size",
        consequence: "Works but adds complexity. Still need pre-funding for large transactions. Misses full benefit of instant system.",
        isOptimal: false
      }
    ],
    explanation: "Instant rails win because they're faster, cheaper, and don't lock capital. You can process more transactions with the same working capital.",
    systemInsight: "When settlement is faster, the whole system benefits. More transactions, happier customers, lower costs. Small infrastructure improvements create big value."
  },
  // Info: Regulatory context (simple)
  {
    id: 15,
    type: "info",
    title: "The Timing",
    content: "India's central bank (RBI) is pushing for faster cross-border payments. They want same-day credit. This creates momentum for companies like Zynk.",
    visual: "RBI = Want faster payments\nZynk = Built for speed\nTiming aligns"
  },
  // Question 7: Regulatory alignment
  {
    id: 16,
    type: "question",
    title: "Regulatory Momentum",
    question: "Why does RBI's push for faster payments help companies like Zynk?",
    options: [
      { id: "a", text: "Companies already built for speed are positioned to benefit", correct: true },
      { id: "b", text: "It doesn't help them", correct: false },
      { id: "c", text: "It makes things harder", correct: false },
      { id: "d", text: "Regulation always hurts startups", correct: false }
    ],
    explanation: "Right. When regulations push for speed, companies that are already built for speed have an advantage. They're aligned with the direction things are moving."
  },
  // Info: B2B infrastructure (simple)
  {
    id: 17,
    type: "info",
    title: "Who Uses Zynk?",
    content: "Zynk doesn't serve consumers directly. They serve payment companies - who then serve consumers. Zynk builds the infrastructure others use.",
    visual: "Zynk = Infrastructure (roads)\nPayment Apps = Companies (cars)\nConsumers = Travelers"
  },
  // Question 8: B2B model
  {
    id: 18,
    type: "question",
    title: "Business Model",
    question: "Zynk is a B2B infrastructure company. What does this mean?",
    options: [
      { id: "a", text: "They serve payment companies, who serve consumers", correct: true },
      { id: "b", text: "They compete directly with payment apps", correct: false },
      { id: "c", text: "They only work with banks", correct: false },
      { id: "d", text: "They serve consumers directly", correct: false }
    ],
    explanation: "Correct. Zynk is infrastructure - they build the payment rails. Payment apps are the companies that use those rails to serve consumers. It's like building highways vs. running a delivery service."
  },
  // Interactive Game: System Effects
  {
    id: 19,
    type: "interactive",
    title: "Your Turn: See the Ripple Effect",
    gameType: "system-map",
    description: "Zynk adds a new payment corridor (US to India). What happens?",
    scenario: "A new corridor opens. How does this affect the ecosystem?",
    choices: [
      {
        id: "a",
        label: "Only Zynk benefits",
        action: "Single point impact",
        consequence: "Too narrow. New corridors enable many players, creating value across the system.",
        isOptimal: false
      },
      {
        id: "b",
        label: "Payment companies can expand → more competition → lower fees → more transactions",
        action: "Ecosystem-wide ripple effects",
        consequence: "Exactly. One improvement enables many others. Competition increases, fees drop, volume grows. The whole system benefits.",
        isOptimal: true
      },
      {
        id: "c",
        label: "Only payment companies benefit",
        action: "Limited impact",
        consequence: "Misses the bigger picture. Consumers, businesses, and the economy all benefit from faster, cheaper payments.",
        isOptimal: false
      }
    ],
    explanation: "Infrastructure improvements create ripple effects. When one corridor opens, it enables payment companies to expand, which benefits consumers through competition and lower fees.",
    systemInsight: "Small infrastructure changes create compounding value. One corridor enables multiple companies, serving millions of consumers. The network effect amplifies the initial improvement."
  },
  // Info: Challenges (simple)
  {
    id: 20,
    type: "info",
    title: "The Challenges",
    content: "Zynk faces hurdles: different regulations in each country, finding liquidity partners, competing with established networks, and proving they can scale.",
    visual: "Challenges:\n• Different rules per country\n• Need liquidity partners\n• Compete with big players\n• Prove scalability"
  },
  // Question 9: Challenges
  {
    id: 21,
    type: "question",
    title: "Biggest Challenge",
    question: "What's likely the biggest challenge for Zynk?",
    options: [
      { id: "a", text: "Navigating different regulations across multiple countries", correct: true },
      { id: "b", text: "Not enough demand for faster payments", correct: false },
      { id: "c", text: "Technology is too expensive", correct: false },
      { id: "d", text: "Seed funding is too small", correct: false }
    ],
    explanation: "Right. Each country has different rules for cross-border payments, compliance requirements, and licensing. Zynk needs to navigate all of this while scaling."
  },
  // Conclusion
  {
    id: 22,
    type: "info",
    title: "You've Got It",
    content: "You now understand how cross-border payments work, why pre-funding is a problem, and how Zynk's approach changes the game. The key insight: infrastructure improvements unlock value across the entire system.",
    visual: "Key Takeaways:\n• Pre-funding locks capital\n• Instant settlement frees it\n• Infrastructure enables others\n• Small changes create big value"
  }
]

export default function ZynkGamePage() {
  const [gameState, setGameState] = useState<GameState>({
    currentSlide: 0,
    score: 0,
    totalQuestions: gameSlides.filter(s => s.type === 'question' || s.type === 'interactive').length,
    completed: false
  })
  const [knowledgePoints, setKnowledgePoints] = useState(100)

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setGameState(prev => ({ ...prev, score: prev.score + 1 }))
      setKnowledgePoints(prev => prev + 10) // Gain 10 points for correct answer
    }
    // Wrong answer: nothing happens (no point loss)
  }

  const handleInteractiveScore = (points: number) => {
    if (points > 0) {
      setGameState(prev => ({ ...prev, score: prev.score + 1 }))
      setKnowledgePoints(prev => prev + 15) // Gain 15 points for interactive game
    }
  }

  const handleNext = () => {
    if (gameState.currentSlide < gameSlides.length - 1) {
      setGameState(prev => ({ ...prev, currentSlide: prev.currentSlide + 1 }))
      audioManager.playProgress()
    } else {
      setGameState(prev => ({ ...prev, completed: true }))
    }
  }

  const handleRestart = () => {
    setGameState({
      currentSlide: 0,
      score: 0,
      totalQuestions: gameSlides.filter(s => s.type === 'question' || s.type === 'interactive').length,
      completed: false
    })
    setKnowledgePoints(100) // Reset to 100
  }

  useEffect(() => {
    if (gameState.completed) {
      setTimeout(() => {
        audioManager.playCompletion()
      }, 300)
    }
  }, [gameState.completed])

  const currentSlide = gameSlides[gameState.currentSlide]
  const progress = gameState.completed ? 100 : ((gameState.currentSlide + 1) / gameSlides.length) * 100

  const renderSlide = () => {
    if (!currentSlide) return null

    switch (currentSlide.type) {
      case 'news':
        return <NewsSlide slide={currentSlide} onNext={handleNext} />
      case 'info':
        return <InfoSlide slide={currentSlide} onNext={handleNext} />
      case 'question':
        return (
          <GameScene 
            slide={currentSlide} 
            onAnswer={handleAnswer} 
            onNext={handleNext} 
          />
        )
      case 'interactive':
        return (
          <InteractiveGame
            slide={currentSlide}
            onNext={handleNext}
            onScore={handleInteractiveScore}
          />
        )
      default:
        return null
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-50 via-success-50 to-warning-50 p-4">
      <AudioControls />
      <div className="max-w-4xl mx-auto">
        <ProgressBar 
          progress={progress} 
          score={gameState.score} 
          total={gameState.totalQuestions}
          knowledgePoints={knowledgePoints}
          showKnowledgePoints={true}
        />
        
        {!gameState.completed ? (
          renderSlide()
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mt-8 text-center animate-bounce-in">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-4xl font-bold text-primary-600 mb-4">Well Done!</h2>
            <p className="text-xl text-gray-700 mb-2">
              You scored {gameState.score} out of {gameState.totalQuestions}!
            </p>
            <p className="text-2xl font-bold text-purple-600 mb-6">
              {knowledgePoints} Knowledge Points
            </p>
            <div className="bg-gradient-to-r from-success-100 to-primary-100 rounded-2xl p-6 mb-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">What You Discovered:</h3>
              <ul className="text-left space-y-2 text-gray-700">
                <li>✓ How cross-border payments work</li>
                <li>✓ Why pre-funding locks capital</li>
                <li>✓ How instant settlement changes the game</li>
                <li>✓ Why infrastructure improvements matter</li>
                <li>✓ How small changes create big value</li>
              </ul>
            </div>
            <button
              onClick={() => {
                audioManager.playClick()
                handleRestart()
              }}
              className="bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xl font-semibold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Play Again 🔄
            </button>
            <div className="mt-6">
              <a
                href="/"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                ← Back to Home
              </a>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
