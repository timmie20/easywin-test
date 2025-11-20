export type GameProps = {
  id: number
  label: string
  imgUrl: string
  coin: number
}

// export interface RewardItem {
//   id: string
//   symbol: string
//   value: number
//   icon?: string
//   color?: string
// }

export interface RewardItem {
  id: string
  symbol: string
  value: number // individual cell value
  matchValue: number // points if 3 match
}

export interface ScratchResult {
  items: RewardItem[]
  timestamp: number
  totalValue: number
}

export interface ScratchConfig {
  threshold: number
  brushRadius: number
  maskColor: string
}

export interface ScratchEvent {
  type: 'start' | 'progress' | 'complete'
  percentage: number
  timestamp: number
}

export type ScratchCompleteCallback = (result: ScratchResult) => void
export type ScratchProgressCallback = (percentage: number) => void
