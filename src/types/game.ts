export type GameState = 
  | 'menu'
  | 'playing'
  | 'drilling'
  | 'fishing'
  | 'reeling'
  | 'result'
  | 'game_over'
  | 'shop'
  | 'map_select'
  | 'tournament'
  | 'inventory'

export type FishRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic'

export type FishActivity = 'diurnal' | 'nocturnal' | 'crepuscular' | 'any'

export type FishBehavior = 'passive' | 'active' | 'aggressive' | 'shy'

export type WeatherType = 'sunny' | 'cloudy' | 'snowy' | 'windy' | 'blizzard'

export type EquipmentSlot = 'drill' | 'rod' | 'sonar' | 'tent' | 'heater' | 'bait' | 'line'

export type TournamentState = 'not_started' | 'active' | 'finished'

export interface WaterCurrent {
  speed: number
  direction: number
  strength: number
}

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
  minDepth: number
  maxDepth: number
  preferredDepth: number
  activity: FishActivity
  behavior: FishBehavior
  preferredWeather: WeatherType[]
  size: 'tiny' | 'small' | 'medium' | 'large' | 'huge' | 'monster'
  difficulty: number
}

export interface CaughtFish extends Fish {
  weight: number
  score: number
  caughtAt: number
  depth: number
  mapId: string
}

export interface IceHole {
  id: string
  x: number
  y: number
  state: 'drilling' | 'ready' | 'fishing' | 'fished' | 'frozen'
  drillProgress: number
  depth: number
  current: WaterCurrent
  createdAt: number
}

export interface Player {
  x: number
  y: number
  coldness: number
  score: number
  speed: number
  money: number
  experience: number
  level: number
}

export interface Bait {
  id: string
  name: string
  icon: string
  biteSpeedBonus: number
  rareFishBonus: number
  count: number
  price: number
  depthBonus: number
  targetSizes: Fish['size'][]
  rarity: FishRarity
  color: string
  description: string
}

export interface Rod {
  id: string
  name: string
  maxTension: number
  reelSpeed: number
  sensitivity: number
  price: number
  level: number
  rarity: FishRarity
  color: string
  description: string
}

export interface FishingLine {
  id: string
  name: string
  strength: number
  visibility: number
  stretch: number
  price: number
  rarity: FishRarity
  color: string
  description: string
}

export interface Drill {
  id: string
  name: string
  drillSpeed: number
  maxIceThickness: number
  noiseLevel: number
  price: number
  fuel: number
  maxFuel: number
  rarity: FishRarity
  color: string
  description: string
}

export interface Sonar {
  id: string
  name: string
  range: number
  accuracy: number
  showsFish: boolean
  showsDepth: boolean
  price: number
  battery: number
  maxBattery: number
  rarity: FishRarity
  color: string
  description: string
}

export interface Tent {
  id: string
  name: string
  warmupRate: number
  coldProtection: number
  setupTime: number
  price: number
  isSetup: boolean
  rarity: FishRarity
  color: string
  description: string
}

export interface Heater {
  id: string
  name: string
  warmupBonus: number
  fuelConsumption: number
  fuel: number
  maxFuel: number
  price: number
  rarity: FishRarity
  color: string
  description: string
}

export type Equipment = Drill | Rod | Sonar | Tent | Heater | Bait | FishingLine

export interface PlayerEquipment {
  drill: Drill | null
  rod: Rod | null
  sonar: Sonar | null
  tent: Tent | null
  heater: Heater | null
  line: FishingLine | null
  baits: Bait[]
  owned: Equipment[]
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
  lineDepth: number
  targetDepth: number
  fishAltitude: number
  fishDistance: number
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
  type: 'snow' | 'ice' | 'splash' | 'water'
}

export interface MapData {
  id: string
  name: string
  description: string
  iceThickness: number
  minDepth: number
  maxDepth: number
  waterColor: string
  iceColor: string
  difficulty: number
  unlockLevel: number
  entryFee: number
  fishSpawnWeights: Record<string, number>
  warmupSpots: Array<{ x: number; y: number; radius: number; name: string }>
  obstacles: Array<{ x: number; y: number; width: number; height: number; type: string }>
  backgroundImage?: string
  previewColor: string
  fishTypes: string[]
}

export interface WeatherState {
  current: WeatherType
  duration: number
  intensity: number
  nextChange: number
}

export interface IceState {
  thickness: number
  stability: number
  temperature: number
}

export interface Tournament {
  id: string
  name: string
  description: string
  mapId: string
  duration: number
  entryFee: number
  prizePool: number
  targetFish: string[]
  minWeight: number
  participants: number
  state: TournamentState
  startTime: number
  timeRemaining: number
  remainingTime: number
  color: string
  leaderboard: Array<{
    rank: number
    playerName: string
    score: number
    fishCount: number
    totalWeight: number
    isPlayer?: boolean
  }>
  playerRank: number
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

export interface SonarReading {
  depth: number
  hasFish: boolean
  fishCount: number
  fishSizes: Fish['size'][]
  fishDepths: number[]
  waterTemp: number
  fish: Array<{ depth: number; size: Fish['size']; rarity: FishRarity }>
}

export interface ShopItem {
  itemId: string
  itemType: EquipmentSlot
  price: number
  available: boolean
  stock: number
}
