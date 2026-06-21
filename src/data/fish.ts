import type { Fish } from '@/types/game'

export const FISH_LIST: Fish[] = [
  {
    id: 'perch',
    name: '河鲈',
    rarity: 'common',
    minWeight: 0.2,
    maxWeight: 0.8,
    baseScore: 10,
    color: '#4a7c59',
    bellyColor: '#d4a574',
    fightStrength: 0.3,
    description: '常见的淡水鱼，体型较小但味道鲜美'
  },
  {
    id: 'roach',
    name: '罗非鱼',
    rarity: 'common',
    minWeight: 0.1,
    maxWeight: 0.5,
    baseScore: 8,
    color: '#8b7355',
    bellyColor: '#f5deb3',
    fightStrength: 0.2,
    description: '小型鱼类，喜欢成群活动'
  },
  {
    id: 'pike',
    name: '白斑狗鱼',
    rarity: 'uncommon',
    minWeight: 0.5,
    maxWeight: 2.0,
    baseScore: 25,
    color: '#6b8e23',
    bellyColor: '#fffacd',
    fightStrength: 0.6,
    description: '凶猛的食肉鱼，力气很大'
  },
  {
    id: 'walleye',
    name: '碧古鱼',
    rarity: 'uncommon',
    minWeight: 0.3,
    maxWeight: 1.5,
    baseScore: 30,
    color: '#556b2f',
    bellyColor: '#ffe4c4',
    fightStrength: 0.5,
    description: '珍贵的食用鱼，肉质细嫩'
  },
  {
    id: 'trout',
    name: '鳟鱼',
    rarity: 'rare',
    minWeight: 0.5,
    maxWeight: 2.5,
    baseScore: 50,
    color: '#cd853f',
    bellyColor: '#fff8dc',
    fightStrength: 0.8,
    description: '漂亮的鲑科鱼类，战斗力强'
  },
  {
    id: 'salmon',
    name: '三文鱼',
    rarity: 'rare',
    minWeight: 1.0,
    maxWeight: 4.0,
    baseScore: 80,
    color: '#cd5c5c',
    bellyColor: '#ffe4e1',
    fightStrength: 0.9,
    description: '大型洄游鱼类，力量惊人'
  },
  {
    id: 'sturgeon',
    name: '鲟鱼',
    rarity: 'legendary',
    minWeight: 3.0,
    maxWeight: 8.0,
    baseScore: 200,
    color: '#4a4a4a',
    bellyColor: '#d3d3d3',
    fightStrength: 1.0,
    description: '古老的巨型鱼类，极其罕见'
  },
  {
    id: 'golden_perch',
    name: '黄金鲈鱼',
    rarity: 'legendary',
    minWeight: 0.8,
    maxWeight: 2.0,
    baseScore: 150,
    color: '#ffd700',
    bellyColor: '#fffacd',
    fightStrength: 0.7,
    description: '传说中的金色鲈鱼，象征好运'
  }
]

export const RARITY_COLORS: Record<string, string> = {
  common: '#9ca3af',
  uncommon: '#22c55e',
  rare: '#3b82f6',
  legendary: '#f59e0b'
}

export const RARITY_NAMES: Record<string, string> = {
  common: '普通',
  uncommon: '稀有',
  rare: '珍稀',
  legendary: '传说'
}

export const getRandomFish = (rareBonus: number = 0): Fish => {
  const weights = {
    common: 60,
    uncommon: 25,
    rare: 12,
    legendary: 3
  }
  
  const adjustedWeights = {
    common: Math.max(10, weights.common - rareBonus * 20),
    uncommon: weights.uncommon + rareBonus * 5,
    rare: weights.rare + rareBonus * 10,
    legendary: weights.legendary + rareBonus * 5
  }
  
  const totalWeight = Object.values(adjustedWeights).reduce((a, b) => a + b, 0)
  let random = Math.random() * totalWeight
  
  let selectedRarity: string = 'common'
  for (const [rarity, weight] of Object.entries(adjustedWeights)) {
    random -= weight
    if (random <= 0) {
      selectedRarity = rarity
      break
    }
  }
  
  const fishOfRarity = FISH_LIST.filter(f => f.rarity === selectedRarity)
  return fishOfRarity[Math.floor(Math.random() * fishOfRarity.length)]
}

export const calculateFishScore = (fish: Fish, weight: number): number => {
  const weightRatio = (weight - fish.minWeight) / (fish.maxWeight - fish.minWeight)
  const weightMultiplier = 0.5 + weightRatio * 1.5
  return Math.floor(fish.baseScore * weightMultiplier)
}
