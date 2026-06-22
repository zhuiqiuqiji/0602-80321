import type { Tournament } from '@/types/game'

export const TOURNAMENTS: Tournament[] = [
  {
    id: 'daily_challenge',
    name: '每日挑战赛',
    description: '每天更新的挑战，在限定时间内获得最高分数',
    mapId: 'beginner_lake',
    duration: 300,
    entryFee: 0,
    prizePool: 500,
    targetFish: [],
    minWeight: 0,
    participants: 50,
    state: 'not_started',
    startTime: 0,
    timeRemaining: 0,
    remainingTime: 0,
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    leaderboard: [],
    playerRank: -1
  },
  {
    id: 'pike_tournament',
    name: '狗鱼争霸赛',
    description: '专门针对白斑狗鱼的比赛，重量越大分数越高',
    mapId: 'frost_bay',
    duration: 600,
    entryFee: 100,
    prizePool: 2000,
    targetFish: ['pike'],
    minWeight: 1,
    participants: 100,
    state: 'not_started',
    startTime: 0,
    timeRemaining: 0,
    remainingTime: 0,
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    leaderboard: [],
    playerRank: -1
  },
  {
    id: 'trout_master',
    name: '鳟鱼大师赛',
    description: '证明你是鳟鱼垂钓大师！',
    mapId: 'arctic_waters',
    duration: 900,
    entryFee: 200,
    prizePool: 5000,
    targetFish: ['trout', 'char'],
    minWeight: 0.5,
    participants: 80,
    state: 'not_started',
    startTime: 0,
    timeRemaining: 0,
    remainingTime: 0,
    color: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    leaderboard: [],
    playerRank: -1
  },
  {
    id: 'deep_sea_hunt',
    name: '深海猎手',
    description: '挑战最深水域的巨型鱼类',
    mapId: 'glacier_lake',
    duration: 1200,
    entryFee: 500,
    prizePool: 15000,
    targetFish: ['sturgeon', 'beluga', 'taimen'],
    minWeight: 3,
    participants: 60,
    state: 'not_started',
    startTime: 0,
    timeRemaining: 0,
    remainingTime: 0,
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    leaderboard: [],
    playerRank: -1
  },
  {
    id: 'legendary_cup',
    name: '传奇杯',
    description: '最高级别的赛事，只有真正的大师才能胜出',
    mapId: 'legendary_ice_sea',
    duration: 1800,
    entryFee: 1000,
    prizePool: 50000,
    targetFish: ['crystal_icefish', 'arctic_phantom', 'frost_king'],
    minWeight: 1,
    participants: 40,
    state: 'not_started',
    startTime: 0,
    timeRemaining: 0,
    remainingTime: 0,
    color: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    leaderboard: [],
    playerRank: -1
  },
  {
    id: 'golden_challenge',
    name: '黄金挑战',
    description: '寻找传说中的黄金鲈鱼！',
    mapId: 'beginner_lake',
    duration: 480,
    entryFee: 50,
    prizePool: 1000,
    targetFish: ['golden_perch'],
    minWeight: 0.5,
    participants: 200,
    state: 'not_started',
    startTime: 0,
    timeRemaining: 0,
    remainingTime: 0,
    color: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
    leaderboard: [],
    playerRank: -1
  }
]

export const generateLeaderboard = (tournament: Tournament, playerScore: number, playerFishCount: number, playerWeight: number) => {
  const leaderboard = []
  const names = ['冰钓大师', '北极渔夫', '雪狼', '冰熊', '极光', '极地风', '冰川', '霜刃', '寒星', '雪狐']
  
  for (let i = 0; i < 9; i++) {
    leaderboard.push({
      rank: i + 1,
      playerName: names[i % names.length] + Math.floor(Math.random() * 100),
      score: Math.floor(playerScore * (0.5 + Math.random() * 0.8)),
      fishCount: Math.floor(Math.random() * 20) + 1,
      totalWeight: Math.random() * 50 + 5,
      isPlayer: false
    })
  }
  
  leaderboard.push({
    rank: 10,
    playerName: '你',
    score: playerScore,
    fishCount: playerFishCount,
    totalWeight: playerWeight,
    isPlayer: true
  })
  
  leaderboard.sort((a, b) => b.score - a.score)
  leaderboard.forEach((entry, index) => {
    entry.rank = index + 1
  })
  
  return leaderboard
}

export const calculateTournamentScore = (fish: any, weight: number, targetFish: string[], minWeight: number): number => {
  if (weight < minWeight) return 0
  
  const baseScore = fish.baseScore * (weight / fish.maxWeight)
  const targetBonus = targetFish.includes(fish.id) ? 2 : 1
  const rarityMultiplier = {
    common: 1,
    uncommon: 1.5,
    rare: 2,
    epic: 3,
    legendary: 5,
    mythic: 10
  }[fish.rarity] || 1
  
  return Math.floor(baseScore * targetBonus * rarityMultiplier)
}
