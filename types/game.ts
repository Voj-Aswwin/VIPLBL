export interface GameState {
  currentSlide: number
  score: number
  totalQuestions: number
  completed: boolean
}

export interface Option {
  id: string
  text: string
  correct: boolean
}

export type SlideType = "news" | "info" | "question" | "interactive" | "conclusion"

export interface InfoSlide {
  id: number
  type: "info"
  title: string
  content: string
  analogy?: string
  framework?: string
  visual?: string
}

export interface QuestionSlide {
  id: number
  type: "question"
  title: string
  question: string
  options: Option[]
  explanation: string
}

export interface NewsSlide {
  id: number
  type: "news"
  title: string
  headline: string
  summary: string
  keyPoints: string[]
}

export interface InteractiveGameSlide {
  id: number
  type: "interactive"
  title: string
  gameType: "liquidity" | "payment-flow" | "decision" | "system-map"
  description: string
  scenario: string
  choices: {
    id: string
    label: string
    action: string
    consequence: string
    isOptimal?: boolean
  }[]
  explanation: string
  systemInsight: string
}

export type GameSlide = NewsSlide | InfoSlide | QuestionSlide | InteractiveGameSlide

