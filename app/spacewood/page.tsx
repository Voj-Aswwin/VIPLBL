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

// Spacewood course: Question-first Socratic approach
// News → Questions (think) → Explain → Interactive → Deeper questions
const gameSlides: GameSlide[] = [
  // News Overview - Brief
  {
    id: 1,
    type: "news",
    title: "The News",
    headline: "Spacewood Raises INR 300 Cr from A91 Partners",
    summary: "Spacewood, a modular furniture company founded in 1996, just raised INR 300 Cr (about $33.8M) from A91 Partners. The company is valued at INR 1,200 Cr. This is a 29-year-old company getting significant growth capital.",
    keyPoints: [
      "INR 300 Cr investment from A91 Partners",
      "Company valued at INR 1,200 Cr",
      "Founded in 1996 - 29 years old",
      "Modular furniture manufacturer"
    ]
  },
  // Question 1: Why invest in old company?
  {
    id: 2,
    type: "question",
    title: "First Thought",
    question: "Spacewood was founded in 1996 - almost 30 years ago. Why would a growth investor like A91 Partners invest in such an old company?",
    options: [
      { id: "a", text: "Old companies are less risky and more stable", correct: false },
      { id: "b", text: "The company has proven operations and is now ready to scale with capital", correct: true },
      { id: "c", text: "Investors prefer established brands over startups", correct: false },
      { id: "d", text: "Old companies always get better valuations", correct: false }
    ],
    explanation: "Right. Established companies with proven operations are attractive when they're ready to scale. Spacewood has 29 years of manufacturing experience, customer relationships, and operational know-how. Now they need capital to grow faster."
  },
  // Info: What is Spacewood?
  {
    id: 3,
    type: "info",
    title: "What Spacewood Does",
    content: "Spacewood makes modular furniture - kitchens, wardrobes, home furniture, and office furniture. They operate 35+ stores, have 500+ dealer partners, and run one of India's largest integrated furniture factories.",
    visual: "Spacewood = Manufacturing + Retail\n• 35+ stores (retail)\n• 500+ dealers (distribution)\n• Large factory (production)\n• B2C + B2B business"
  },
  // Question 2: Valuation math
  {
    id: 4,
    type: "question",
    title: "The Numbers",
    question: "A91 invested INR 300 Cr for a company valued at INR 1,200 Cr. What percentage of the company did they get?",
    options: [
      { id: "a", text: "20%", correct: false },
      { id: "b", text: "25%", correct: true },
      { id: "c", text: "30%", correct: false },
      { id: "d", text: "40%", correct: false }
    ],
    explanation: "Correct. INR 300 Cr ÷ INR 1,200 Cr = 25%. A91 Partners now owns 25% of Spacewood. The founders and previous shareholders' ownership gets diluted proportionally."
  },
  // Question 3: Why this valuation?
  {
    id: 5,
    type: "question",
    title: "Valuation Context",
    question: "Spacewood's revenue was INR 600 Cr in FY24. They're valued at INR 1,200 Cr. What multiple of revenue is this?",
    options: [
      { id: "a", text: "1x revenue (company worth same as annual revenue)", correct: false },
      { id: "b", text: "2x revenue (company worth twice annual revenue)", correct: true },
      { id: "c", text: "5x revenue", correct: false },
      { id: "d", text: "10x revenue", correct: false }
    ],
    explanation: "Exactly. INR 1,200 Cr valuation ÷ INR 600 Cr revenue = 2x revenue multiple. This is reasonable for a profitable manufacturing company with established operations and growth potential."
  },
  // Info: Business model
  {
    id: 6,
    type: "info",
    title: "Spacewood's Business Model",
    content: "Spacewood operates multiple channels: own stores (35+), dealer network (500+), online (website, Amazon, Pepperfry), and B2B (corporate clients like Accenture, HDFC). They also have a doors division supplying to real estate developers.",
    visual: "Revenue Streams:\n• Retail stores (35+)\n• Dealer network (500+)\n• Online platforms\n• B2B corporate clients\n• Doors to developers"
  },
  // Question 4: Why integrated model?
  {
    id: 7,
    type: "question",
    title: "The Manufacturing Question",
    question: "Spacewood owns and operates its own factory - an 'integrated manufacturing' model. Why might this be an advantage over companies that just design and outsource manufacturing?",
    options: [
      { id: "a", text: "Better control over quality, costs, and delivery timelines", correct: true },
      { id: "b", text: "It's always cheaper to own factories", correct: false },
      { id: "c", text: "Outsourcing is always worse", correct: false },
      { id: "d", text: "Factories are easier to manage than suppliers", correct: false }
    ],
    explanation: "Right. Integrated manufacturing gives control - you can ensure quality, manage costs better, and control delivery schedules. But it requires significant capital and operational expertise, which Spacewood has built over 29 years."
  },
  // Question 5: Market context
  {
    id: 8,
    type: "question",
    title: "Market Timing",
    question: "The news mentions that Pepperfry (once valued at $350M) is being acquired in a distress deal. Why might Spacewood succeed where asset-light players like Pepperfry struggled?",
    options: [
      { id: "a", text: "Integrated manufacturing allows better pricing and faster delivery - key competitive advantages", correct: true },
      { id: "b", text: "Spacewood is older, so it's better", correct: false },
      { id: "c", text: "Online-only models always fail", correct: false },
      { id: "d", text: "Pepperfry made bad decisions", correct: false }
    ],
    explanation: "Correct. Asset-light models (like Pepperfry) rely on suppliers and warehousing, which adds costs and delays. Integrated manufacturing (like Spacewood) controls the entire chain, enabling better prices and faster delivery - key competitive advantages."
  },
  // Info: Who is A91 Partners?
  {
    id: 9,
    type: "info",
    title: "The Investor: A91 Partners",
    content: "A91 Partners is a growth-stage private equity firm. They invest in established companies that are ready to scale. This is different from early-stage VCs who bet on new ideas. A91 backs proven businesses that need capital to grow.",
    visual: "A91 Partners = Growth Equity\n• Invests in established companies\n• Not early-stage startups\n• Helps scale proven businesses\n• Takes significant stakes"
  },
  // Question 6: Why growth equity?
  {
    id: 10,
    type: "question",
    title: "Investment Stage",
    question: "Why would A91 Partners (a growth equity firm) invest in Spacewood, rather than an early-stage VC?",
    options: [
      { id: "a", text: "Spacewood is proven and profitable - growth equity fits companies ready to scale, not test ideas", correct: true },
      { id: "b", text: "Growth equity is always better than VC", correct: false },
      { id: "c", text: "VCs don't invest in furniture companies", correct: false },
      { id: "d", text: "A91 got a better deal than VCs would", correct: false }
    ],
    explanation: "Exactly. Growth equity invests in proven businesses ready to scale. Spacewood has 29 years of operations, profitability, and market presence. They need capital to expand, not to test if the business works. That's growth equity's sweet spot."
  },
  // Interactive Game: Business Model Decision
  {
    id: 11,
    type: "interactive",
    title: "Your Turn: Choose Your Model",
    gameType: "decision",
    description: "You're starting a furniture company. You need to decide your business model.",
    scenario: "You can either: (A) Build a factory and manufacture (integrated), or (B) Design and outsource manufacturing (asset-light). Which do you choose?",
    choices: [
      {
        id: "a",
        label: "Asset-light: Design and outsource",
        action: "Focus on brand, design, marketing. Let suppliers handle manufacturing",
        consequence: "Lower upfront costs. But you depend on suppliers - quality control harder, margins thinner, delivery slower. If suppliers fail, you're stuck. Hard to compete on price.",
        isOptimal: false
      },
      {
        id: "b",
        label: "Integrated: Build your own factory",
        action: "Own manufacturing, control quality, manage costs directly",
        consequence: "High upfront investment. But you control quality, costs, and delivery. Better margins, faster delivery, can compete on price. Harder to build, but stronger competitive moat once built.",
        isOptimal: true
      },
      {
        id: "c",
        label: "Hybrid: Start asset-light, build factory later",
        action: "Begin with outsourcing, transition to own manufacturing",
        consequence: "Smart if you can execute. Lower initial risk, but transition is complex. Need capital later to build factory. Many companies struggle with the transition.",
        isOptimal: false
      }
    ],
    explanation: "Integrated manufacturing is harder to build but creates a stronger competitive position. Spacewood has this advantage after 29 years. Asset-light models can work, but they're more vulnerable to competitive pressure.",
    systemInsight: "Business models aren't just about what you do - they're about competitive positioning. Integrated manufacturing is a moat: hard to replicate, enables better pricing and delivery. This is why Spacewood is attractive to investors while asset-light players struggle."
  },
  // Info: B2B + B2C model
  {
    id: 12,
    type: "info",
    title: "Dual Business Model",
    content: "Spacewood serves both consumers (B2C) and businesses (B2B). They sell to individuals through stores and online, and to corporations like Accenture and HDFC for office furniture. They also supply doors to real estate developers.",
    visual: "Revenue Mix:\n• B2C: Stores + Online (consumers)\n• B2B: Corporate clients (offices)\n• Developers: Doors division\n\nDiversified revenue = Lower risk"
  },
  // Question 7: Why dual model?
  {
    id: 13,
    type: "question",
    title: "Business Diversification",
    question: "Why might having both B2C and B2B revenue streams be valuable for Spacewood?",
    options: [
      { id: "a", text: "Diversification reduces risk - if one market slows, the other can compensate", correct: true },
      { id: "b", text: "B2B is always more profitable than B2C", correct: false },
      { id: "c", text: "It's easier to manage both", correct: false },
      { id: "d", text: "Investors prefer companies with both", correct: false }
    ],
    explanation: "Right. Diversification reduces risk. If consumer spending slows, B2B contracts continue. If corporate spending slows, retail can compensate. This makes the business more resilient to market cycles."
  },
  // Question 8: Revenue growth
  {
    id: 14,
    type: "question",
    title: "Growth Expectations",
    question: "Spacewood expects INR 700 Cr revenue in FY26 (from INR 600 Cr in FY24). That's about 17% growth. Why might investors be comfortable with this growth rate?",
    options: [
      { id: "a", text: "For a profitable, established company, sustainable growth is better than explosive growth that might be unsustainable", correct: true },
      { id: "b", text: "17% is very high growth", correct: false },
      { id: "c", text: "Growth doesn't matter for old companies", correct: false },
      { id: "d", text: "Investors always want 100% growth", correct: false }
    ],
    explanation: "Exactly. For established companies, sustainable growth (15-30%) is often better than explosive growth. Spacewood is profitable and proven. Steady, sustainable growth with profitability is more attractive than high-growth but unprofitable models."
  },
  // Info: Market dynamics
  {
    id: 15,
    type: "info",
    title: "The Furniture Market Context",
    content: "India's furniture market is shifting. Pepperfry (asset-light, online-heavy) is being acquired in distress. Urban Ladder was acquired by Reliance. Companies with integrated manufacturing (like Ikea, Wakefit, Spacewood) are gaining ground.",
    visual: "Market Shift:\n• Asset-light models struggling\n• Integrated manufacturing winning\n• Better prices + faster delivery = competitive advantage"
  },
  // Question 9: Market dynamics
  {
    id: 16,
    type: "question",
    title: "Market Patterns",
    question: "Why are integrated manufacturing models (Spacewood, Ikea, Wakefit) gaining ground while asset-light models (Pepperfry, Urban Ladder) struggle?",
    options: [
      { id: "a", text: "Integrated models control costs and delivery better, enabling competitive pricing and faster service", correct: true },
      { id: "b", text: "Asset-light models are always bad", correct: false },
      { id: "c", text: "Online-only models don't work", correct: false },
      { id: "d", text: "Manufacturing is always better", correct: false }
    ],
    explanation: "Correct. Integrated models control the entire value chain - they can optimize costs, ensure quality, and deliver faster. This enables competitive pricing and better customer experience. Asset-light models depend on suppliers, which adds layers of cost and delay."
  },
  // Interactive Game: Use of Funds
  {
    id: 17,
    type: "interactive",
    title: "Your Turn: Allocate the Capital",
    gameType: "decision",
    description: "You're Spacewood's leadership. You just received INR 300 Cr. How do you prioritize?",
    scenario: "You need to expand stores, upgrade technology, strengthen operations, and grow online. INR 300 Cr is significant but not unlimited. What's your priority?",
    choices: [
      {
        id: "a",
        label: "Expand stores aggressively: 100 stores immediately",
        action: "Focus on rapid retail expansion",
        consequence: "Aggressive expansion spreads resources thin. New stores need time to become profitable. High risk of over-expansion without proper operations foundation. May burn through capital quickly.",
        isOptimal: false
      },
      {
        id: "b",
        label: "Balance: Expand stores + upgrade tech + strengthen operations",
        action: "Holistic approach - grow while improving systems",
        consequence: "Balanced approach. Expand stores (to 100 target) while upgrading technology and operations. Ensures growth is sustainable. Better unit economics as you scale. Sustainable expansion.",
        isOptimal: true
      },
      {
        id: "c",
        label: "Only upgrade technology and operations",
        action: "Focus on efficiency, delay expansion",
        consequence: "Safe but slow. You improve efficiency but miss growth opportunities. Competitors may capture market share. Capital underutilized for growth.",
        isOptimal: false
      }
    ],
    explanation: "Balanced growth is key. You need to expand (capture market share) while strengthening operations (ensure profitability). Expansion without operational strength leads to problems. But focusing only on operations while competitors expand is also risky.",
    systemInsight: "Capital allocation is about balancing growth and sustainability. Too aggressive = burn through capital. Too conservative = miss opportunities. The right balance drives long-term value."
  },
  // Question 10: What they're solving
  {
    id: 18,
    type: "question",
    title: "The Problem Spacewood Solves",
    question: "What core problem does Spacewood solve for customers?",
    options: [
      { id: "a", text: "Providing quality modular furniture with faster delivery and better pricing through integrated manufacturing", correct: true },
      { id: "b", text: "Making furniture cheaper than everyone else", correct: false },
      { id: "c", text: "Only selling online", correct: false },
      { id: "d", text: "Only serving corporate clients", correct: false }
    ],
    explanation: "Right. Spacewood solves the quality-delivery-price equation through integrated manufacturing. They can offer better prices (control costs), faster delivery (control supply chain), and consistent quality (control manufacturing) - all because they own the factory."
  },
  // Info: Stakeholders
  {
    id: 19,
    type: "info",
    title: "Key Stakeholders",
    content: "Spacewood serves multiple stakeholders: Consumers (retail), Corporate clients (Accenture, Capgemini, HDFC, Adani), Real estate developers (Godrej Properties, DLF, Lodha, M3M), Dealers (500+ partners), and now A91 Partners (25% owner).",
    visual: "Stakeholders:\n• Consumers (retail)\n• Corporate clients (B2B)\n• Developers (doors)\n• Dealer network\n• Investors (A91)"
  },
  // Question 11: Stakeholder alignment
  {
    id: 20,
    type: "question",
    title: "Stakeholder Dynamics",
    question: "Why might serving multiple stakeholder groups (consumers, corporates, developers) be strategically valuable?",
    options: [
      { id: "a", text: "Diversified revenue streams reduce dependency on any single customer segment, creating business resilience", correct: true },
      { id: "b", text: "More stakeholders always mean more revenue", correct: false },
      { id: "c", text: "It's easier to manage one type of customer", correct: false },
      { id: "d", text: "Investors prefer complex businesses", correct: false }
    ],
    explanation: "Exactly. Diversification across stakeholders reduces risk. If retail slows, corporate contracts continue. If corporate spending reduces, retail and developer business can compensate. This resilience makes the business more attractive to investors."
  },
  // Question 12: Why now?
  {
    id: 21,
    type: "question",
    title: "Why This Investment Now?",
    question: "Spacewood has been around for 29 years. Why is A91 investing now, in 2025?",
    options: [
      { id: "a", text: "The company is at an inflection point - proven operations, market opportunity, and need for capital to scale", correct: true },
      { id: "b", text: "Furniture market just became attractive", correct: false },
      { id: "c", text: "A91 had money to invest", correct: false },
      { id: "d", text: "Spacewood was struggling and needed rescue", correct: false }
    ],
    explanation: "Right. Timing matters. Spacewood has proven operations, market presence, and profitability. The furniture market is consolidating (asset-light players struggling), creating opportunity. They need capital to expand stores and capture market share. Perfect timing for growth equity."
  },
  // Conclusion
  {
    id: 22,
    type: "info",
    title: "What You've Discovered",
    content: "You've learned how established companies scale with growth capital, why business models matter (integrated vs asset-light), how diversification reduces risk, and why timing and market dynamics shape investment decisions.",
    visual: "Key Insights:\n• Growth equity fits proven companies\n• Integrated manufacturing = competitive moat\n• Diversification = resilience\n• Timing matters in investments"
  }
]

export default function SpacewoodGamePage() {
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
      setKnowledgePoints(prev => prev + 10)
    }
  }

  const handleInteractiveScore = (points: number) => {
    if (points > 0) {
      setGameState(prev => ({ ...prev, score: prev.score + 1 }))
      setKnowledgePoints(prev => prev + 15)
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
    setKnowledgePoints(100)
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
                <li>✓ Why growth equity invests in established companies</li>
                <li>✓ How business models create competitive advantages</li>
                <li>✓ Why integrated manufacturing beats asset-light models</li>
                <li>✓ How diversification reduces business risk</li>
                <li>✓ How market dynamics shape investment opportunities</li>
                <li>✓ Why timing matters in investment decisions</li>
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

