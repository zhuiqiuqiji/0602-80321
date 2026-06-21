export type GameState = 
  | 'menu'
  | 'playing'
  | 'drilling'
  | 'fishing'
  | 'reeling'
  | 'result'
  | 'game_over'

export type FishRarity = 'common' | 'uncommon' | 'rare' | 'legendary'

export interface Fish {
  id: string
  name: string
  rarity: FishRarity
  minWeight: number
  maxWeight: number
  baseScore: number
  color: string
  bellyColor: string
  fightStrength: number
  description: string
}

export interface CaughtFish extends Fish {
  weight: number
  score: number
  caughtAt: number
}

export interface IceHole {
  id: string
  x: number
  y: number
  state: 'drilling' | 'ready' | 'fishing' | 'fished'
  drillProgress: number
}

export interface Player {
  x: number
  y: number
  coldness: number
  score: number
  speed: number
}

export interface Bait {
  id: string
  name: string
  icon: string
  biteSpeedBonus: number
  rareFishBonus: number
  count: number
}

export interface Rod {
  id: string
  name: string
  maxTension: number
  reelSpeed: number
}

export interface FishingState {
  currentHoleId: string | null
  baitId: string | null
  isBiting: boolean
  biteProgress: number
  biteTimer: number
  tension: number
  fish: Fish | null
  fishWeight: number
  reelingProgress: number
  fishDirection: number
  fishStrength: number
}

export interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
  color: string
  type: 'snow' | 'ice' | 'splash'
}

export interface GameConfig {
  canvasWidth: number
  canvasHeight: number
  playerSpeed: number
  coldnessRate: number
  drillDuration: number
  minBiteTime: number
  maxBiteTime: number
  maxTension: number
  tensionDecay: number
  reelGain: number
  fishEscapesTension: number
  lineBreaksTension: number
}
