import type { Drill, Rod, Sonar, Tent, Heater, Bait, FishingLine } from '@/types/game'

export const DRILLS: Drill[] = [
  {
    id: 'manual_drill',
    name: '手摇冰钻',
    drillSpeed: 1,
    maxIceThickness: 50,
    noiseLevel: 3,
    price: 0,
    fuel: 100,
    maxFuel: 100,
    rarity: 'common',
    color: '#6b7280',
    description: '基础的手动冰钻，适合初学者使用'
  },
  {
    id: 'gas_drill',
    name: '汽油冰钻',
    drillSpeed: 2.5,
    maxIceThickness: 100,
    noiseLevel: 8,
    price: 500,
    fuel: 100,
    maxFuel: 100,
    rarity: 'uncommon',
    color: '#22c55e',
    description: '汽油动力冰钻，钻孔速度快，但噪音较大'
  },
  {
    id: 'electric_drill',
    name: '电动冰钻',
    drillSpeed: 2,
    maxIceThickness: 80,
    noiseLevel: 5,
    price: 800,
    fuel: 100,
    maxFuel: 100,
    rarity: 'rare',
    color: '#3b82f6',
    description: '电动冰钻，静音环保，适合长时间使用'
  },
  {
    id: 'pro_drill',
    name: '专业冰钻',
    drillSpeed: 3.5,
    maxIceThickness: 150,
    noiseLevel: 6,
    price: 2000,
    fuel: 100,
    maxFuel: 100,
    rarity: 'epic',
    color: '#a855f7',
    description: '专业级冰钻，速度快，噪音低，专业选手首选'
  }
]

export const RODS: Rod[] = [
  {
    id: 'basic_rod',
    name: '基础冰钓竿',
    maxTension: 100,
    reelSpeed: 1,
    sensitivity: 1,
    price: 0,
    level: 1,
    rarity: 'common',
    color: '#6b7280',
    description: '入门级冰钓竿，适合新手练习'
  },
  {
    id: 'light_rod',
    name: '轻型软调竿',
    maxTension: 80,
    reelSpeed: 1.2,
    sensitivity: 1.5,
    price: 300,
    level: 2,
    rarity: 'uncommon',
    color: '#22c55e',
    description: '轻型软调竿，灵敏度高，适合钓小型鱼类'
  },
  {
    id: 'medium_rod',
    name: '中型万能竿',
    maxTension: 120,
    reelSpeed: 1.1,
    sensitivity: 1.3,
    price: 600,
    level: 3,
    rarity: 'rare',
    color: '#3b82f6',
    description: '中型万能竿，各项性能均衡，适合多种场合'
  },
  {
    id: 'heavy_rod',
    name: '重型硬调竿',
    maxTension: 180,
    reelSpeed: 0.9,
    sensitivity: 0.8,
    price: 1200,
    level: 4,
    rarity: 'epic',
    color: '#a855f7',
    description: '重型硬调竿，拉力强劲，适合钓大型鱼类'
  },
  {
    id: 'pro_rod',
    name: '专业竞技竿',
    maxTension: 150,
    reelSpeed: 1.5,
    sensitivity: 2,
    price: 3000,
    level: 5,
    rarity: 'legendary',
    color: '#eab308',
    description: '专业竞技竿，性能卓越，各项指标顶尖'
  }
]

export const LINES: FishingLine[] = [
  {
    id: 'nylon_line',
    name: '尼龙线',
    strength: 1,
    visibility: 0.5,
    stretch: 1.2,
    price: 0,
    rarity: 'common',
    color: '#6b7280',
    description: '普通尼龙线，性价比高'
  },
  {
    id: 'fluorocarbon_line',
    name: '碳氟线',
    strength: 1.2,
    visibility: 0.2,
    stretch: 0.8,
    price: 200,
    rarity: 'uncommon',
    color: '#22c55e',
    description: '碳氟线，低可视度，鱼不易察觉'
  },
  {
    id: 'braided_line',
    name: '编织线',
    strength: 1.5,
    visibility: 0.8,
    stretch: 0.3,
    price: 500,
    rarity: 'rare',
    color: '#3b82f6',
    description: '高强度编织线，几乎无延展性，拉力强劲'
  },
  {
    id: 'titanium_line',
    name: '钛合金线',
    strength: 2,
    visibility: 0.1,
    stretch: 0.5,
    price: 1500,
    rarity: 'epic',
    color: '#a855f7',
    description: '钛合金线，强度高，耐腐蚀，顶级鱼线'
  }
]

export const SONARS: Sonar[] = [
  {
    id: 'basic_sonar',
    name: '基础鱼探仪',
    range: 20,
    accuracy: 0.6,
    showsFish: true,
    showsDepth: true,
    price: 400,
    battery: 100,
    maxBattery: 100,
    rarity: 'uncommon',
    color: '#22c55e',
    description: '基础鱼探仪，可以探测鱼群位置和水深'
  },
  {
    id: 'advanced_sonar',
    name: '高级鱼探仪',
    range: 40,
    accuracy: 0.8,
    showsFish: true,
    showsDepth: true,
    price: 1200,
    battery: 100,
    maxBattery: 100,
    rarity: 'rare',
    color: '#3b82f6',
    description: '高级鱼探仪，探测范围广，精度高'
  },
  {
    id: 'pro_sonar',
    name: '专业鱼探仪',
    range: 60,
    accuracy: 0.95,
    showsFish: true,
    showsDepth: true,
    price: 3000,
    battery: 100,
    maxBattery: 100,
    rarity: 'epic',
    color: '#a855f7',
    description: '专业鱼探仪，可以精确显示鱼的大小和深度'
  }
]

export const TENTS: Tent[] = [
  {
    id: 'basic_tent',
    name: '简易帐篷',
    warmupRate: 2,
    coldProtection: 0.1,
    setupTime: 10,
    price: 300,
    isSetup: false,
    rarity: 'common',
    color: '#6b7280',
    description: '简易帐篷，提供基本的防风保暖'
  },
  {
    id: 'insulated_tent',
    name: '保温帐篷',
    warmupRate: 4,
    coldProtection: 0.25,
    setupTime: 15,
    price: 800,
    isSetup: false,
    rarity: 'rare',
    color: '#3b82f6',
    description: '保温帐篷，保暖效果好，适合长时间垂钓'
  },
  {
    id: 'luxury_tent',
    name: '豪华冰钓屋',
    warmupRate: 8,
    coldProtection: 0.5,
    setupTime: 30,
    price: 2500,
    isSetup: false,
    rarity: 'epic',
    color: '#a855f7',
    description: '豪华冰钓屋，保暖效果极佳，移动钓鱼屋'
  }
]

export const HEATERS: Heater[] = [
  {
    id: 'small_heater',
    name: '小型暖炉',
    warmupBonus: 2,
    fuelConsumption: 0.5,
    fuel: 100,
    maxFuel: 100,
    price: 200,
    rarity: 'common',
    color: '#6b7280',
    description: '小型暖炉，提供基础取暖'
  },
  {
    id: 'portable_heater',
    name: '便携加热器',
    warmupBonus: 4,
    fuelConsumption: 0.8,
    fuel: 100,
    maxFuel: 100,
    price: 500,
    rarity: 'uncommon',
    color: '#22c55e',
    description: '便携加热器，取暖效果好，便于携带'
  },
  {
    id: 'industrial_heater',
    name: '工业加热器',
    warmupBonus: 8,
    fuelConsumption: 1.5,
    fuel: 100,
    maxFuel: 100,
    price: 1500,
    rarity: 'rare',
    color: '#3b82f6',
    description: '工业级加热器，取暖效果强劲'
  }
]

export const BAITS: Bait[] = [
  {
    id: 'worm',
    name: '蚯蚓',
    icon: '🐛',
    biteSpeedBonus: 0,
    rareFishBonus: 0,
    count: 20,
    price: 10,
    depthBonus: 0,
    targetSizes: ['tiny', 'small', 'medium'],
    rarity: 'common',
    color: '#6b7280',
    description: '万能鱼饵，适合各种小型鱼类'
  },
  {
    id: 'maggot',
    name: '蛆虫',
    icon: '🪱',
    biteSpeedBonus: 0.2,
    rareFishBonus: 0,
    count: 15,
    price: 15,
    depthBonus: 0,
    targetSizes: ['tiny', 'small'],
    rarity: 'common',
    color: '#6b7280',
    description: '蛆虫，咬钩速度快，适合钓小鱼'
  },
  {
    id: 'minnow',
    name: '小鱼饵',
    icon: '🐟',
    biteSpeedBonus: 0.1,
    rareFishBonus: 0.2,
    count: 10,
    price: 30,
    depthBonus: 5,
    targetSizes: ['medium', 'large'],
    rarity: 'uncommon',
    color: '#22c55e',
    description: '小鱼饵，吸引中大型掠食性鱼类'
  },
  {
    id: 'spinner',
    name: '路亚假饵',
    icon: '✨',
    biteSpeedBonus: -0.1,
    rareFishBonus: 0.4,
    count: 5,
    price: 80,
    depthBonus: 10,
    targetSizes: ['medium', 'large', 'huge'],
    rarity: 'rare',
    color: '#3b82f6',
    description: '路亚假饵，吸引大型稀有鱼类'
  },
  {
    id: 'jig',
    name: '铁板钓组',
    icon: '⚓',
    biteSpeedBonus: 0,
    rareFishBonus: 0.6,
    count: 8,
    price: 100,
    depthBonus: 20,
    targetSizes: ['large', 'huge', 'monster'],
    rarity: 'epic',
    color: '#a855f7',
    description: '铁板钓组，专门针对超大型鱼类'
  },
  {
    id: 'glow_bait',
    name: '夜光饵',
    icon: '💫',
    biteSpeedBonus: 0.3,
    rareFishBonus: 0.3,
    count: 6,
    price: 120,
    depthBonus: 15,
    targetSizes: ['small', 'medium', 'large'],
    rarity: 'rare',
    color: '#3b82f6',
    description: '夜光饵，在深水中发光，吸引鱼群'
  }
]

export const getDrillById = (id: string): Drill | undefined => DRILLS.find(d => d.id === id)
export const getRodById = (id: string): Rod | undefined => RODS.find(r => r.id === id)
export const getLineById = (id: string): FishingLine | undefined => LINES.find(l => l.id === id)
export const getSonarById = (id: string): Sonar | undefined => SONARS.find(s => s.id === id)
export const getTentById = (id: string): Tent | undefined => TENTS.find(t => t.id === id)
export const getHeaterById = (id: string): Heater | undefined => HEATERS.find(h => h.id === id)
export const getBaitById = (id: string): Bait | undefined => BAITS.find(b => b.id === id)
