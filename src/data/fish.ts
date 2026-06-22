import type { Fish, FishRarity, WeatherType } from '@/types/game'

export const FISH_LIST: Fish[] = [
  {
    id: 'minnow',
    name: '鲦鱼',
    rarity: 'common',
    minWeight: 0.02,
    maxWeight: 0.1,
    baseScore: 5,
    color: '#a8d8ea',
    bellyColor: '#f0f8ff',
    fightStrength: 0.1,
    description: '小型鱼类，常作为饵料鱼',
    minDepth: 1,
    maxDepth: 5,
    preferredDepth: 2,
    activity: 'any',
    behavior: 'active',
    preferredWeather: ['sunny', 'cloudy'],
    size: 'tiny',
    difficulty: 1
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
    description: '小型鱼类，喜欢成群活动',
    minDepth: 1,
    maxDepth: 8,
    preferredDepth: 3,
    activity: 'diurnal',
    behavior: 'active',
    preferredWeather: ['sunny'],
    size: 'small',
    difficulty: 1
  },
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
    description: '常见的淡水鱼，体型较小但味道鲜美',
    minDepth: 2,
    maxDepth: 10,
    preferredDepth: 5,
    activity: 'diurnal',
    behavior: 'aggressive',
    preferredWeather: ['sunny', 'cloudy'],
    size: 'small',
    difficulty: 2
  },
  {
    id: 'rudd',
    name: '红眼鱼',
    rarity: 'common',
    minWeight: 0.15,
    maxWeight: 0.6,
    baseScore: 12,
    color: '#daa520',
    bellyColor: '#fff8dc',
    fightStrength: 0.25,
    description: '有着红色眼睛的美丽小鱼',
    minDepth: 1,
    maxDepth: 6,
    preferredDepth: 3,
    activity: 'diurnal',
    behavior: 'shy',
    preferredWeather: ['sunny'],
    size: 'small',
    difficulty: 2
  },
  {
    id: 'bleak',
    name: '欧鳊',
    rarity: 'common',
    minWeight: 0.05,
    maxWeight: 0.2,
    baseScore: 6,
    color: '#c0c0c0',
    bellyColor: '#ffffff',
    fightStrength: 0.15,
    description: '银色的小型鱼类，常跃出水面',
    minDepth: 0.5,
    maxDepth: 4,
    preferredDepth: 2,
    activity: 'diurnal',
    behavior: 'active',
    preferredWeather: ['sunny', 'windy'],
    size: 'tiny',
    difficulty: 1
  },
  {
    id: 'gudgeon',
    name: '鮈鱼',
    rarity: 'common',
    minWeight: 0.03,
    maxWeight: 0.15,
    baseScore: 7,
    color: '#696969',
    bellyColor: '#d3d3d3',
    fightStrength: 0.18,
    description: '底栖小型鱼类，嘴部有须',
    minDepth: 2,
    maxDepth: 8,
    preferredDepth: 5,
    activity: 'any',
    behavior: 'passive',
    preferredWeather: ['cloudy', 'snowy'],
    size: 'tiny',
    difficulty: 1
  },
  {
    id: 'crucian',
    name: '鲫鱼',
    rarity: 'common',
    minWeight: 0.2,
    maxWeight: 1.0,
    baseScore: 15,
    color: '#556b2f',
    bellyColor: '#f5f5dc',
    fightStrength: 0.35,
    description: '适应性极强的淡水鱼',
    minDepth: 1,
    maxDepth: 10,
    preferredDepth: 4,
    activity: 'any',
    behavior: 'passive',
    preferredWeather: ['cloudy', 'snowy'],
    size: 'small',
    difficulty: 2
  },
  {
    id: 'tench',
    name: '丁鱥',
    rarity: 'uncommon',
    minWeight: 0.3,
    maxWeight: 1.5,
    baseScore: 20,
    color: '#2e8b57',
    bellyColor: '#ffdab9',
    fightStrength: 0.45,
    description: '体型粗壮，皮肤有粘液',
    minDepth: 3,
    maxDepth: 12,
    preferredDepth: 7,
    activity: 'crepuscular',
    behavior: 'shy',
    preferredWeather: ['cloudy', 'snowy'],
    size: 'medium',
    difficulty: 3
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
    description: '凶猛的食肉鱼，力气很大',
    minDepth: 2,
    maxDepth: 15,
    preferredDepth: 8,
    activity: 'crepuscular',
    behavior: 'aggressive',
    preferredWeather: ['cloudy', 'windy'],
    size: 'medium',
    difficulty: 4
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
    description: '珍贵的食用鱼，肉质细嫩',
    minDepth: 5,
    maxDepth: 20,
    preferredDepth: 12,
    activity: 'nocturnal',
    behavior: 'active',
    preferredWeather: ['cloudy', 'snowy'],
    size: 'medium',
    difficulty: 4
  },
  {
    id: 'burbot',
    name: '江鳕',
    rarity: 'uncommon',
    minWeight: 0.4,
    maxWeight: 2.5,
    baseScore: 28,
    color: '#4a4a4a',
    bellyColor: '#c0c0c0',
    fightStrength: 0.55,
    description: '淡水鳕鱼类，冬季活跃',
    minDepth: 5,
    maxDepth: 25,
    preferredDepth: 15,
    activity: 'nocturnal',
    behavior: 'active',
    preferredWeather: ['snowy', 'blizzard'],
    size: 'medium',
    difficulty: 4
  },
  {
    id: 'whitefish',
    name: '白鱼',
    rarity: 'uncommon',
    minWeight: 0.3,
    maxWeight: 1.8,
    baseScore: 22,
    color: '#e8e8e8',
    bellyColor: '#ffffff',
    fightStrength: 0.4,
    description: '银白色的洄游鱼类',
    minDepth: 3,
    maxDepth: 18,
    preferredDepth: 10,
    activity: 'diurnal',
    behavior: 'active',
    preferredWeather: ['sunny', 'cloudy'],
    size: 'medium',
    difficulty: 3
  },
  {
    id: 'grayling',
    name: '茴鱼',
    rarity: 'uncommon',
    minWeight: 0.2,
    maxWeight: 1.2,
    baseScore: 26,
    color: '#708090',
    bellyColor: '#ffe4e1',
    fightStrength: 0.48,
    description: '有着美丽背鳍的冷水鱼',
    minDepth: 2,
    maxDepth: 12,
    preferredDepth: 6,
    activity: 'diurnal',
    behavior: 'shy',
    preferredWeather: ['sunny', 'cloudy'],
    size: 'small',
    difficulty: 4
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
    description: '漂亮的鲑科鱼类，战斗力强',
    minDepth: 3,
    maxDepth: 20,
    preferredDepth: 10,
    activity: 'crepuscular',
    behavior: 'active',
    preferredWeather: ['cloudy', 'snowy'],
    size: 'medium',
    difficulty: 5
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
    description: '大型洄游鱼类，力量惊人',
    minDepth: 5,
    maxDepth: 30,
    preferredDepth: 18,
    activity: 'any',
    behavior: 'aggressive',
    preferredWeather: ['cloudy', 'windy'],
    size: 'large',
    difficulty: 6
  },
  {
    id: 'char',
    name: '红点鲑',
    rarity: 'rare',
    minWeight: 0.4,
    maxWeight: 2.0,
    baseScore: 55,
    color: '#8b0000',
    bellyColor: '#ffc0cb',
    fightStrength: 0.75,
    description: '北极地区的珍稀鲑鱼',
    minDepth: 4,
    maxDepth: 25,
    preferredDepth: 14,
    activity: 'any',
    behavior: 'active',
    preferredWeather: ['snowy', 'blizzard'],
    size: 'medium',
    difficulty: 5
  },
  {
    id: 'taimen',
    name: '哲罗鲑',
    rarity: 'rare',
    minWeight: 1.5,
    maxWeight: 5.0,
    baseScore: 90,
    color: '#2f4f4f',
    bellyColor: '#a9a9a9',
    fightStrength: 0.95,
    description: '巨大的淡水食肉鱼',
    minDepth: 8,
    maxDepth: 40,
    preferredDepth: 25,
    activity: 'crepuscular',
    behavior: 'aggressive',
    preferredWeather: ['snowy', 'cloudy'],
    size: 'large',
    difficulty: 7
  },
  {
    id: 'nelma',
    name: '北鲑',
    rarity: 'rare',
    minWeight: 0.8,
    maxWeight: 3.5,
    baseScore: 70,
    color: '#c0c0c0',
    bellyColor: '#f0f8ff',
    fightStrength: 0.85,
    description: '珍贵的北极淡水鱼',
    minDepth: 6,
    maxDepth: 35,
    preferredDepth: 20,
    activity: 'nocturnal',
    behavior: 'active',
    preferredWeather: ['snowy', 'blizzard'],
    size: 'large',
    difficulty: 6
  },
  {
    id: 'muksun',
    name: '穆克松白鱼',
    rarity: 'rare',
    minWeight: 0.5,
    maxWeight: 2.0,
    baseScore: 60,
    color: '#dcdcdc',
    bellyColor: '#fffafa',
    fightStrength: 0.7,
    description: '西伯利亚的珍稀白鱼',
    minDepth: 5,
    maxDepth: 25,
    preferredDepth: 15,
    activity: 'any',
    behavior: 'passive',
    preferredWeather: ['snowy', 'cloudy'],
    size: 'medium',
    difficulty: 5
  },
  {
    id: 'sturgeon',
    name: '鲟鱼',
    rarity: 'epic',
    minWeight: 3.0,
    maxWeight: 8.0,
    baseScore: 200,
    color: '#4a4a4a',
    bellyColor: '#d3d3d3',
    fightStrength: 1.0,
    description: '古老的巨型鱼类，极其罕见',
    minDepth: 10,
    maxDepth: 50,
    preferredDepth: 35,
    activity: 'nocturnal',
    behavior: 'passive',
    preferredWeather: ['snowy', 'blizzard'],
    size: 'huge',
    difficulty: 8
  },
  {
    id: 'beluga',
    name: '欧鳇',
    rarity: 'epic',
    minWeight: 5.0,
    maxWeight: 12.0,
    baseScore: 350,
    color: '#2f2f2f',
    bellyColor: '#808080',
    fightStrength: 1.1,
    description: '最大的淡水鱼之一',
    minDepth: 15,
    maxDepth: 60,
    preferredDepth: 40,
    activity: 'nocturnal',
    behavior: 'aggressive',
    preferredWeather: ['blizzard', 'snowy'],
    size: 'huge',
    difficulty: 9
  },
  {
    id: 'golden_perch',
    name: '黄金鲈鱼',
    rarity: 'epic',
    minWeight: 0.8,
    maxWeight: 2.0,
    baseScore: 150,
    color: '#ffd700',
    bellyColor: '#fffacd',
    fightStrength: 0.7,
    description: '传说中的金色鲈鱼，象征好运',
    minDepth: 3,
    maxDepth: 15,
    preferredDepth: 8,
    activity: 'crepuscular',
    behavior: 'shy',
    preferredWeather: ['sunny'],
    size: 'medium',
    difficulty: 8
  },
  {
    id: 'crystal_icefish',
    name: '水晶冰鱼',
    rarity: 'legendary',
    minWeight: 0.5,
    maxWeight: 1.5,
    baseScore: 500,
    color: '#e0ffff',
    bellyColor: '#ffffff',
    fightStrength: 0.6,
    description: '传说中生活在极寒冰层下的透明鱼',
    minDepth: 20,
    maxDepth: 80,
    preferredDepth: 50,
    activity: 'any',
    behavior: 'shy',
    preferredWeather: ['blizzard'],
    size: 'medium',
    difficulty: 10
  },
  {
    id: 'arctic_phantom',
    name: '北极魅影',
    rarity: 'legendary',
    minWeight: 2.0,
    maxWeight: 6.0,
    baseScore: 800,
    color: '#483d8b',
    bellyColor: '#e6e6fa',
    fightStrength: 1.2,
    description: '神出鬼没的北极巨鱼，几乎无人钓获',
    minDepth: 30,
    maxDepth: 100,
    preferredDepth: 70,
    activity: 'nocturnal',
    behavior: 'aggressive',
    preferredWeather: ['blizzard'],
    size: 'large',
    difficulty: 10
  },
  {
    id: 'frost_king',
    name: '冰霜之王',
    rarity: 'mythic',
    minWeight: 10.0,
    maxWeight: 20.0,
    baseScore: 2000,
    color: '#00bfff',
    bellyColor: '#f0ffff',
    fightStrength: 1.5,
    description: '传说中的冰湖霸主，只有最勇敢的渔夫才能挑战',
    minDepth: 50,
    maxDepth: 150,
    preferredDepth: 100,
    activity: 'nocturnal',
    behavior: 'aggressive',
    preferredWeather: ['blizzard'],
    size: 'monster',
    difficulty: 10
  }
]

export const RARITY_COLORS: Record<FishRarity, string> = {
  common: '#9ca3af',
  uncommon: '#22c55e',
  rare: '#3b82f6',
  epic: '#a855f7',
  legendary: '#f59e0b',
  mythic: '#ef4444'
}

export const RARITY_NAMES: Record<FishRarity, string> = {
  common: '普通',
  uncommon: '稀有',
  rare: '珍稀',
  epic: '史诗',
  legendary: '传说',
  mythic: '神话'
}

export const ACTIVITY_NAMES: Record<string, string> = {
  diurnal: '昼行',
  nocturnal: '夜行',
  crepuscular: '晨昏',
  any: '全天'
}

export const BEHAVIOR_NAMES: Record<string, string> = {
  passive: '温和',
  active: '活跃',
  aggressive: '凶猛',
  shy: '胆小'
}

export const WEATHER_NAMES: Record<WeatherType, string> = {
  sunny: '晴天',
  cloudy: '多云',
  snowy: '小雪',
  windy: '大风',
  blizzard: '暴雪'
}

export const SIZE_NAMES: Record<string, string> = {
  tiny: '极小',
  small: '小型',
  medium: '中型',
  large: '大型',
  huge: '巨型',
  monster: '怪兽级'
}

export const getRandomFish = (rareBonus: number = 0, depth: number = 10, weather: WeatherType = 'cloudy'): Fish => {
  const weights = {
    common: 50,
    uncommon: 25,
    rare: 15,
    epic: 7,
    legendary: 2.5,
    mythic: 0.5
  }
  
  const adjustedWeights = {
    common: Math.max(10, weights.common - rareBonus * 15),
    uncommon: weights.uncommon + rareBonus * 3,
    rare: weights.rare + rareBonus * 8,
    epic: weights.epic + rareBonus * 3,
    legendary: weights.legendary + rareBonus * 1,
    mythic: weights.mythic + rareBonus * 0.5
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
  
  let fishOfRarity = FISH_LIST.filter(f => f.rarity === selectedRarity)
  
  fishOfRarity = fishOfRarity.filter(f => {
    const inDepth = depth >= f.minDepth && depth <= f.maxDepth
    const weatherMatch = f.preferredWeather.includes(weather)
    return inDepth && (weatherMatch || Math.random() < 0.3)
  })
  
  if (fishOfRarity.length === 0) {
    fishOfRarity = FISH_LIST.filter(f => f.rarity === 'common')
  }
  
  return fishOfRarity[Math.floor(Math.random() * fishOfRarity.length)]
}

export const calculateFishScore = (fish: Fish, weight: number): number => {
  const weightRatio = (weight - fish.minWeight) / (fish.maxWeight - fish.minWeight)
  const weightMultiplier = 0.5 + weightRatio * 1.5
  const difficultyMultiplier = 1 + fish.difficulty * 0.1
  return Math.floor(fish.baseScore * weightMultiplier * difficultyMultiplier)
}

export const getFishById = (id: string): Fish | undefined => {
  return FISH_LIST.find(f => f.id === id)
}
