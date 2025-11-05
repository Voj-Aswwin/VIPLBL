'use client'

import { useState, useEffect } from 'react'
import GameScene from '@/components/GameScene'
import InfoSlide from '@/components/InfoSlide'
import NewsSlide from '@/components/NewsSlide'
import ProgressBar from '@/components/ProgressBar'
import AudioControls from '@/components/AudioControls'
import { GameState, GameSlide } from '@/types/game'
import { audioManager } from '@/utils/audio'

// Restructured game flow: News → Info → Question → Info → Question...
const gameSlides: GameSlide[] = [
  // News Overview
  {
    id: 1,
    type: "news",
    title: "Scapia Funding News",
    headline: "Scapia Secures $40 Million Series B Funding",
    summary: "Scapia, a travel-focused fintech company, has just raised $40 million in Series B funding led by Peak XV Partners (formerly Sequoia Capital India). This is a significant milestone for the company.",
    keyPoints: [
      "Scapia raised $40 million in funding",
      "This is called 'Series B' funding",
      "Peak XV Partners led the investment",
      "Scapia is a travel fintech company"
    ]
  },
  // Info: What is Series B?
  {
    id: 2,
    type: "info",
    title: "What is Series B Funding?",
    content: "Series B funding is a growth-stage investment round. Think of it like this: a company has already proven its product works, has customers, and is ready to scale up significantly.",
    analogy: "Imagine you started a lemonade stand. Series A was when you proved it works in your neighborhood. Series B is when you're ready to open lemonade stands in 10 cities!",
    framework: "Funding Stages:\n• Seed: Just an idea (planting the seed)\n• Series A: Product works, some customers (sprouting)\n• Series B: Ready to grow big (growing the tree)\n• Series C+: Scaling nationwide (forest of trees)"
  },
  // Question 1
  {
    id: 3,
    type: "question",
    title: "Understanding Series B",
    question: "What stage is a company typically at when it raises Series B funding?",
    options: [
      { id: "a", text: "Just starting with an idea", correct: false },
      { id: "b", text: "Has proven product works and is ready to scale", correct: true },
      { id: "c", text: "About to go public (IPO)", correct: false },
      { id: "d", text: "Just launched their first product", correct: false }
    ],
    explanation: "Exactly! Series B means the company has proven its business model works, has real customers, and is ready to scale operations. It's like a restaurant that's successful in one city and wants to open in 10 more cities."
  },
  // Info: What does "leading" mean?
  {
    id: 4,
    type: "info",
    title: "What Does 'Leading' a Round Mean?",
    content: "When Peak XV Partners 'led' this round, it means they took the primary role in organizing the investment. They negotiated the terms, set the valuation, and often brought other investors along.",
    analogy: "Think of it like organizing a group dinner. The 'lead' investor is like the person who picks the restaurant, negotiates the table, and invites friends to join. Others can chip in, but the lead organizes everything.",
    framework: "Lead Investor Role:\n• Negotiates the deal terms\n• Sets the company valuation\n• Invests a significant amount\n• Brings other investors (co-investors)\n• Takes a board seat usually"
  },
  // Question 2
  {
    id: 5,
    type: "question",
    title: "Understanding Lead Investors",
    question: "When Peak XV Partners 'led' the Series B round, what did they do?",
    options: [
      { id: "a", text: "They invested the most money", correct: false },
      { id: "b", text: "They organized the deal and brought other investors", correct: true },
      { id: "c", text: "They own the company now", correct: false },
      { id: "d", text: "They just invested money, nothing else", correct: false }
    ],
    explanation: "Correct! Leading a round means taking the primary role in structuring the deal, negotiating terms, and often bringing in co-investors. They may not always invest the most, but they organize and lead the investment."
  },
  // Info: Valuation
  {
    id: 6,
    type: "info",
    title: "Understanding Company Valuation",
    content: "When Scapia raised $40 million, the company was valued at $200 million (called 'post-money valuation'). This means Peak XV Partners got 20% ownership (40M ÷ 200M = 20%).",
    analogy: "Imagine Scapia is a pizza. The whole pizza is worth $200 (valuation). Peak XV bought a slice worth $40, so they own 20% of the pizza (40 ÷ 200 = 0.20 or 20%).",
    visual: "Valuation Breakdown:\n\nTotal Pizza (Company) = $200M\n├─ Peak XV's Slice = $40M (20%)\n├─ Founders' Slice = ? (diluted)\n└─ Previous Investors' Slices = ? (diluted)\n\nWhen new money comes in, everyone's slice gets smaller (dilution), but the whole pizza is now bigger!"
  },
  // Question 3
  {
    id: 7,
    type: "question",
    title: "Valuation Math",
    question: "If Scapia is valued at $200 million and Peak XV invested $40 million, what percentage do they own?",
    options: [
      { id: "a", text: "10%", correct: false },
      { id: "b", text: "20%", correct: true },
      { id: "c", text: "40%", correct: false },
      { id: "d", text: "50%", correct: false }
    ],
    explanation: "Perfect! $40M ÷ $200M = 20%. This is simple division: investment amount divided by total company value equals ownership percentage. Peak XV now owns 20% of Scapia."
  },
  // Info: What to do with the money?
  {
    id: 8,
    type: "info",
    title: "What Should Scapia Do With $40 Million?",
    content: "As CXO, you need to decide how to use this money. The key is balance: invest in product improvement, grow the team strategically, and expand marketing - but not all at once recklessly.",
    analogy: "Think of it like remodeling a house with $40K. You don't spend it all on fancy furniture (marketing). You need to fix the foundation (product), add rooms carefully (team), and then decorate (marketing). Balance is key!",
    framework: "Typical Series B Allocation:\n• 40-50%: Product & Technology (core offering)\n• 20-30%: Sales & Marketing (growth)\n• 20-30%: Team Expansion (key hires)\n• 5-10%: Operations & Infrastructure\n\nNever: Save it all! Growth capital must be deployed."
  },
  // Question 4
  {
    id: 9,
    type: "question",
    title: "Strategic Fund Allocation",
    question: "As Scapia's CXO, what should be your top priority for the Series B funds?",
    options: [
      { id: "a", text: "Product Development - Improve core travel + fintech features", correct: true },
      { id: "b", text: "Spend everything on TV ads to get customers", correct: false },
      { id: "c", text: "Hire 100 people immediately", correct: false },
      { id: "d", text: "Save it all in the bank for safety", correct: false }
    ],
    explanation: "Right! Product development is crucial because it's your competitive advantage. But remember - a balanced approach works best. You need product (40-50%), marketing (20-30%), and team (20-30%) working together."
  },
  // Info: Team Building
  {
    id: 10,
    type: "info",
    title: "Building Your Team Wisely",
    content: "Series B companies need to hire strategically, not just hire more people. Focus on senior talent who can build systems, lead teams, and scale operations.",
    analogy: "It's like building a sports team. You don't just hire 50 rookies. You hire a few star players (senior leaders) who can coach and develop the team. Quality over quantity!",
    framework: "Strategic Hiring:\n✓ Engineering Leads (build systems)\n✓ Product Managers (prioritize features)\n✓ Sales Leaders (scale revenue)\n✓ Marketing Experts (grow brand)\n✗ Avoid: Hiring just for numbers\n✗ Avoid: Hiring too fast (burn cash)\n\nEach hire should add significant value."
  },
  // Question 5
  {
    id: 11,
    type: "question",
    title: "Team Building Strategy",
    question: "What's the smart approach to hiring with Series B funds?",
    options: [
      { id: "a", text: "Hire 100 people quickly - more people = faster growth", correct: false },
      { id: "b", text: "Hire strategically - focus on senior leaders and key roles", correct: true },
      { id: "c", text: "Only hire engineers - product is everything", correct: false },
      { id: "d", text: "Don't hire - use only freelancers", correct: false }
    ],
    explanation: "Exactly! Strategic hiring means quality over quantity. At Series B, you need experienced leaders who can build systems for scale, not just more bodies. Each hire should be a strategic addition."
  },
  // Info: Market Signals
  {
    id: 12,
    type: "info",
    title: "What Does This Funding Signal to the Market?",
    content: "A successful Series B round sends a strong signal: the company has proven product-market fit, investors believe in growth potential, and the business model is validated. This attracts talent, customers, and partners.",
    analogy: "It's like a restaurant getting a Michelin star. It doesn't just mean you have money - it's a stamp of approval that says 'This is legit, this is going places!' People want to work there, eat there, and partner with you.",
    framework: "Market Signals from Series B:\n✓ Validated business model\n✓ Strong growth potential\n✓ Attracts top talent\n✓ Builds customer trust\n✓ Attracts partnerships\n✓ Shows market confidence\n\nIt's not just money - it's validation!"
  },
  // Question 6
  {
    id: 13,
    type: "question",
    title: "Market Impact",
    question: "What market signal does a successful Series B funding round send?",
    options: [
      { id: "a", text: "The company is struggling and desperate for money", correct: false },
      { id: "b", text: "Strong validation - proven business model and growth potential", correct: true },
      { id: "c", text: "The company is about to go public", correct: false },
      { id: "d", text: "The founders are selling out", correct: false }
    ],
    explanation: "Perfect! Series B is a strong validation signal. It shows investors, customers, and talent that the company has proven its worth and is ready to scale. It's a vote of confidence, not a sign of weakness."
  },
  // Conclusion
  {
    id: 14,
    type: "info",
    title: "Congratulations, CXO! 🎉",
    content: "You've successfully navigated understanding Series B funding! The key lesson: It's not about raising money - it's about deploying it strategically to build a stronger company.",
    framework: "Key Takeaways:\n✓ Series B = growth stage after product-market fit\n✓ Lead investor organizes the deal\n✓ Valuation determines ownership %\n✓ Strategic fund allocation is crucial\n✓ Quality hiring > quantity\n✓ Funding sends market signals\n\nRemember: Execution matters more than the money!"
  }
]

export default function GamePage() {
  const [gameState, setGameState] = useState<GameState>({
    currentSlide: 0,
    score: 0,
    totalQuestions: gameSlides.filter(s => s.type === 'question').length,
    completed: false
  })

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setGameState(prev => ({ ...prev, score: prev.score + 1 }))
    }
  }

  const handleNext = () => {
    if (gameState.currentSlide < gameSlides.length - 1) {
      setGameState(prev => ({ ...prev, currentSlide: prev.currentSlide + 1 }))
      // Play progress sound when moving to next slide
      audioManager.playProgress()
    } else {
      setGameState(prev => ({ ...prev, completed: true }))
    }
  }

  const handleRestart = () => {
    setGameState({
      currentSlide: 0,
      score: 0,
      totalQuestions: gameSlides.filter(s => s.type === 'question').length,
      completed: false
    })
  }

  // Play completion sound when game is completed
  useEffect(() => {
    if (gameState.completed) {
      setTimeout(() => {
        audioManager.playCompletion()
      }, 300)
    }
  }, [gameState.completed])

  const currentSlide = gameSlides[gameState.currentSlide]
  const questionCount = gameSlides.filter(s => s.type === 'question').length
  const answeredQuestions = gameState.currentSlide > 0 
    ? gameSlides.slice(0, gameState.currentSlide + 1).filter(s => s.type === 'question').length
    : 0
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
        />
        
        {!gameState.completed ? (
          renderSlide()
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mt-8 text-center animate-bounce-in">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-4xl font-bold text-primary-600 mb-4">Congratulations, CXO!</h2>
            <p className="text-xl text-gray-700 mb-6">
              You scored {gameState.score} out of {gameState.totalQuestions}!
            </p>
            <div className="bg-gradient-to-r from-success-100 to-primary-100 rounded-2xl p-6 mb-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">What You Learned:</h3>
              <ul className="text-left space-y-2 text-gray-700">
                <li>✓ What Series B funding means and when it happens</li>
                <li>✓ How lead investors organize funding rounds</li>
                <li>✓ Understanding company valuation and ownership</li>
                <li>✓ Strategic fund allocation for growth-stage companies</li>
                <li>✓ Building a strong team at scale</li>
                <li>✓ How funding sends market signals</li>
                <li>✓ The importance of strategic execution over just raising money</li>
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
