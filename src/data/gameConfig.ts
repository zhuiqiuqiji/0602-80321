import type { Bait, Rod, GameConfig } from '@/types/game'

export const BAITS: Bait[] = [
  {
    id: 'worm',
    name: '蚯蚓',
    icon: '🐛',
    biteSpeedBonus: 0,
    rareFishBonus: 0,
    count: 20
  },
  {
    id: 'maggot',
    name: '蛆虫',
    icon: '🪱',
    biteSpeedBonus: 0.2,
    rareFishBonus: 0,
    count: 15
  },
  {
    id: 'minnow',
    name: '小鱼饵',
    icon: '🐟',
    biteSpeedBonus: 0.1,
    rareFishBonus: 0.2,
    count: 10
  },
  {
    id: 'spinner',
    name: '路亚假饵',
    icon: '✨',
    biteSpeedBonus: -0.1,
    rareFishBonus: 0.4,
    count: 5
  }
]

export const RODS: Rod[] = [
  {
    id: 'basic',
    name: '基础鱼竿',
    maxTension: 100,
    reelSpeed: 1
  }
]

export const GAME_CONFIG: GameConfig = {
  canvasWidth: 960,
  canvasHeight: 600,
  playerSpeed: 150,
  coldnessRate: 1.5,
  drillDuration: 2000,
  minBiteTime: 3000,
  maxBiteTime: 12000,
  maxTension: 100,
  tensionDecay: 8,
  reelGain: 12,
  fishEscapesTension: 15,
  lineBreaksTension: 90
}

export const WARMUP_SPOTS = [
  { x: 100, y: 100, radius: 60, name: '篝火' },
  { x: 860, y: 500, radius: 60, name: '帐篷' }
]

export const getWarmupRate = (playerX: number, playerY: number): number => {
  let warmupRate = 0
  for (const spot of WARMUP_SPOTS) {
    const dist = Math.sqrt((playerX - spot.x) ** 2 + (playerY - spot.y) ** 2)
    if (dist < spot.radius) {
      warmupRate = Math.max(warmupRate, (1 - dist / spot.radius) * 8)
    }
  }
  return warmupRate
}
