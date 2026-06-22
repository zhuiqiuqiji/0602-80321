import type { MapData, WeatherType } from '@/types/game'

export const MAPS: MapData[] = [
  {
    id: 'beginner_lake',
    name: '新手湖',
    description: '适合新手的平静小湖，冰层稳定，鱼类丰富',
    iceThickness: 30,
    minDepth: 2,
    maxDepth: 20,
    waterColor: '#4a90a4',
    iceColor: '#b8d8e8',
    difficulty: 1,
    unlockLevel: 1,
    entryFee: 0,
    previewColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    fishTypes: ['minnow', 'roach', 'perch', 'rudd', 'bleak', 'gudgeon', 'crucian', 'tench', 'pike', 'walleye', 'trout', 'golden_perch'],
    fishSpawnWeights: {
      minnow: 20, roach: 18, perch: 15, rudd: 12, bleak: 10, gudgeon: 8, 
      crucian: 6, tench: 4, pike: 3, walleye: 2, trout: 1, golden_perch: 0.5
    },
    warmupSpots: [
      { x: 100, y: 100, radius: 60, name: '篝火' },
      { x: 860, y: 500, radius: 60, name: '帐篷' }
    ],
    obstacles: [
      { x: 300, y: 150, width: 80, height: 40, type: 'crack' },
      { x: 600, y: 400, width: 60, height: 30, type: 'thin_ice' }
    ]
  },
  {
    id: 'frost_bay',
    name: '霜冻湾',
    description: '较深的海湾，栖息着多种中型鱼类',
    iceThickness: 45,
    minDepth: 5,
    maxDepth: 35,
    waterColor: '#3a7a90',
    iceColor: '#a8c8d8',
    difficulty: 2,
    unlockLevel: 3,
    entryFee: 50,
    previewColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fishTypes: ['perch', 'roach', 'crucian', 'tench', 'pike', 'walleye', 'burbot', 'whitefish', 'grayling', 'trout', 'salmon', 'char'],
    fishSpawnWeights: {
      perch: 15, roach: 10, crucian: 12, tench: 10, pike: 12, walleye: 10,
      burbot: 8, whitefish: 8, grayling: 6, trout: 5, salmon: 3, char: 2
    },
    warmupSpots: [
      { x: 80, y: 80, radius: 70, name: '大篝火' },
      { x: 480, y: 550, radius: 80, name: '钓鱼屋' },
      { x: 880, y: 120, radius: 60, name: '暖炉' }
    ],
    obstacles: [
      { x: 200, y: 250, width: 100, height: 50, type: 'rock' },
      { x: 500, y: 300, width: 70, height: 35, type: 'crack' },
      { x: 700, y: 450, width: 90, height: 45, type: 'thin_ice' }
    ]
  },
  {
    id: 'arctic_waters',
    name: '北极水域',
    description: '寒冷的北极湖区，珍稀鱼类的栖息地',
    iceThickness: 60,
    minDepth: 10,
    maxDepth: 60,
    waterColor: '#2a5a70',
    iceColor: '#98b8c8',
    difficulty: 3,
    unlockLevel: 5,
    entryFee: 200,
    previewColor: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    fishTypes: ['walleye', 'burbot', 'whitefish', 'char', 'taimen', 'nelma', 'muksun', 'trout', 'salmon', 'sturgeon', 'crystal_icefish', 'arctic_phantom'],
    fishSpawnWeights: {
      walleye: 12, burbot: 15, whitefish: 10, char: 12, taimen: 8,
      nelma: 8, muksun: 10, trout: 8, salmon: 6, sturgeon: 4, 
      crystal_icefish: 2, arctic_phantom: 1
    },
    warmupSpots: [
      { x: 120, y: 300, radius: 80, name: '取暖站' },
      { x: 500, y: 100, radius: 90, name: '科考站' },
      { x: 850, y: 450, radius: 70, name: '柴油暖炉' }
    ],
    obstacles: [
      { x: 150, y: 150, width: 120, height: 60, type: 'pressure_ridge' },
      { x: 400, y: 400, width: 100, height: 50, type: 'crack' },
      { x: 650, y: 200, width: 80, height: 40, type: 'thin_ice' },
      { x: 300, y: 500, width: 70, height: 35, type: 'rock' }
    ]
  },
  {
    id: 'glacier_lake',
    name: '冰川湖',
    description: '古老冰川形成的深水湖，传说有巨鱼出没',
    iceThickness: 80,
    minDepth: 20,
    maxDepth: 100,
    waterColor: '#1a4a60',
    iceColor: '#88a8b8',
    difficulty: 4,
    unlockLevel: 8,
    entryFee: 500,
    previewColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    fishTypes: ['burbot', 'char', 'taimen', 'nelma', 'muksun', 'sturgeon', 'beluga', 'crystal_icefish', 'arctic_phantom', 'golden_perch', 'frost_king'],
    fishSpawnWeights: {
      burbot: 10, char: 10, taimen: 12, nelma: 10, muksun: 8,
      sturgeon: 10, beluga: 6, crystal_icefish: 8, arctic_phantom: 4,
      golden_perch: 5, frost_king: 2
    },
    warmupSpots: [
      { x: 100, y: 100, radius: 100, name: '基地营地' },
      { x: 480, y: 300, radius: 80, name: '移动暖房' },
      { x: 860, y: 500, radius: 90, name: '地热口' }
    ],
    obstacles: [
      { x: 200, y: 350, width: 150, height: 70, type: 'glacier' },
      { x: 550, y: 150, width: 120, height: 60, type: 'pressure_ridge' },
      { x: 700, y: 450, width: 100, height: 50, type: 'crack' },
      { x: 350, y: 500, width: 80, height: 40, type: 'thin_ice' }
    ]
  },
  {
    id: 'legendary_ice_sea',
    name: '传奇冰海',
    description: '只有最勇敢的渔夫才敢挑战的神秘海域',
    iceThickness: 100,
    minDepth: 30,
    maxDepth: 150,
    waterColor: '#0a3a50',
    iceColor: '#7898a8',
    difficulty: 5,
    unlockLevel: 12,
    entryFee: 1000,
    previewColor: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    fishTypes: ['taimen', 'nelma', 'sturgeon', 'beluga', 'crystal_icefish', 'arctic_phantom', 'golden_perch', 'frost_king', 'salmon', 'char'],
    fishSpawnWeights: {
      taimen: 12, nelma: 10, sturgeon: 12, beluga: 10,
      crystal_icefish: 15, arctic_phantom: 10, golden_perch: 8,
      frost_king: 5, salmon: 6, char: 8
    },
    warmupSpots: [
      { x: 480, y: 300, radius: 120, name: '主基地' },
      { x: 150, y: 150, radius: 80, name: '前哨站' },
      { x: 820, y: 500, radius: 80, name: '应急站' }
    ],
    obstacles: [
      { x: 100, y: 400, width: 180, height: 80, type: 'iceberg' },
      { x: 600, y: 100, width: 150, height: 70, type: 'glacier' },
      { x: 350, y: 500, width: 120, height: 60, type: 'pressure_ridge' },
      { x: 750, y: 300, width: 100, height: 50, type: 'crack' }
    ]
  }
]

export const getMapById = (id: string): MapData | undefined => {
  return MAPS.find(m => m.id === id)
}

export const getAvailableMaps = (playerLevel: number): MapData[] => {
  return MAPS.filter(m => m.unlockLevel <= playerLevel)
}

export const getWeatherEffect = (weather: WeatherType): {
  coldnessMultiplier: number
  biteRateMultiplier: number
  visibility: number
  rareFishBonus: number
} => {
  const effects: Record<WeatherType, any> = {
    sunny: {
      coldnessMultiplier: 0.8,
      biteRateMultiplier: 1.2,
      visibility: 1,
      rareFishBonus: 0
    },
    cloudy: {
      coldnessMultiplier: 1,
      biteRateMultiplier: 1,
      visibility: 0.9,
      rareFishBonus: 0.1
    },
    snowy: {
      coldnessMultiplier: 1.3,
      biteRateMultiplier: 1.1,
      visibility: 0.7,
      rareFishBonus: 0.2
    },
    windy: {
      coldnessMultiplier: 1.5,
      biteRateMultiplier: 0.8,
      visibility: 0.6,
      rareFishBonus: 0.15
    },
    blizzard: {
      coldnessMultiplier: 2,
      biteRateMultiplier: 0.6,
      visibility: 0.3,
      rareFishBonus: 0.5
    }
  }
  return effects[weather]
}

export const getWeatherDuration = (weather: WeatherType): number => {
  const durations: Record<WeatherType, number> = {
    sunny: 120000,
    cloudy: 90000,
    snowy: 60000,
    windy: 45000,
    blizzard: 30000
  }
  return durations[weather]
}

export const getNextWeather = (current: WeatherType): WeatherType => {
  const weathers: WeatherType[] = ['sunny', 'cloudy', 'snowy', 'windy', 'blizzard']
  const transitionWeights: Record<WeatherType, number[]> = {
    sunny: [30, 50, 15, 5, 0],
    cloudy: [25, 30, 25, 15, 5],
    snowy: [10, 25, 30, 25, 10],
    windy: [5, 20, 30, 25, 20],
    blizzard: [0, 10, 30, 35, 25]
  }
  
  const weights = transitionWeights[current]
  const totalWeight = weights.reduce((a, b) => a + b, 0)
  let random = Math.random() * totalWeight
  
  for (let i = 0; i < weathers.length; i++) {
    random -= weights[i]
    if (random <= 0) return weathers[i]
  }
  
  return 'cloudy'
}
