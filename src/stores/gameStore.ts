import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { GameState, Player, IceHole, FishingState, CaughtFish, Bait, Particle } from '@/types/game'
import { GAME_CONFIG, BAITS, WARMUP_SPOTS, getWarmupRate } from '@/data/gameConfig'
import { getRandomFish, calculateFishScore } from '@/data/fish'

export const useGameStore = defineStore('game', () => {
  const gameState = ref<GameState>('menu')
  const player = ref<Player>({
    x: GAME_CONFIG.canvasWidth / 2,
    y: GAME_CONFIG.canvasHeight / 2,
    coldness: 0,
    score: 0,
    speed: GAME_CONFIG.playerSpeed
  })
  const iceHoles = ref<IceHole[]>([])
  const fishing = ref<FishingState>({
    currentHoleId: null,
    baitId: null,
    isBiting: false,
    biteProgress: 0,
    biteTimer: 0,
    tension: 50,
    fish: null,
    fishWeight: 0,
    reelingProgress: 0,
    fishDirection: 0,
    fishStrength: 0
  })
  const baits = ref<Bait[]>(JSON.parse(JSON.stringify(BAITS)))
  const selectedBaitId = ref<string>('worm')
  const caughtFish = ref<CaughtFish[]>([])
  const lastCaughtFish = ref<CaughtFish | null>(null)
  const particles = ref<Particle[]>([])
  const keys = ref<Set<string>>(new Set())
  const highScore = ref<number>(parseInt(localStorage.getItem('iceFishing_highScore') || '0'))
  const gameTime = ref<number>(0)
  const comboCount = ref<number>(0)

  const currentBait = computed(() => baits.value.find(b => b.id === selectedBaitId.value) || null)
  
  const currentHole = computed(() => {
    if (!fishing.value.currentHoleId) return null
    return iceHoles.value.find(h => h.id === fishing.value.currentHoleId) || null
  })

  const coldnessLevel = computed(() => {
    if (player.value.coldness < 30) return 'warm'
    if (player.value.coldness < 60) return 'cool'
    if (player.value.coldness < 85) return 'cold'
    return 'freezing'
  })

  const startGame = () => {
    gameState.value = 'playing'
    player.value = {
      x: GAME_CONFIG.canvasWidth / 2,
      y: GAME_CONFIG.canvasHeight / 2,
      coldness: 10,
      score: 0,
      speed: GAME_CONFIG.playerSpeed
    }
    iceHoles.value = []
    fishing.value = {
      currentHoleId: null,
      baitId: null,
      isBiting: false,
      biteProgress: 0,
      biteTimer: 0,
      tension: 50,
      fish: null,
      fishWeight: 0,
      reelingProgress: 0,
      fishDirection: 0,
      fishStrength: 0
    }
    baits.value = JSON.parse(JSON.stringify(BAITS))
    selectedBaitId.value = 'worm'
    caughtFish.value = []
    lastCaughtFish.value = null
    particles.value = []
    gameTime.value = 0
    comboCount.value = 0
  }

  const updatePlayerPosition = (dt: number) => {
    if (gameState.value !== 'playing') return
    
    const speed = player.value.speed * (player.value.coldness > 80 ? 0.5 : 1)
    let dx = 0
    let dy = 0
    
    if (keys.value.has('ArrowUp') || keys.value.has('KeyW')) dy -= 1
    if (keys.value.has('ArrowDown') || keys.value.has('KeyS')) dy += 1
    if (keys.value.has('ArrowLeft') || keys.value.has('KeyA')) dx -= 1
    if (keys.value.has('ArrowRight') || keys.value.has('KeyD')) dx += 1
    
    if (dx !== 0 || dy !== 0) {
      const len = Math.sqrt(dx * dx + dy * dy)
      dx /= len
      dy /= len
      
      player.value.x += dx * speed * dt
      player.value.y += dy * speed * dt
      
      player.value.x = Math.max(20, Math.min(GAME_CONFIG.canvasWidth - 20, player.value.x))
      player.value.y = Math.max(20, Math.min(GAME_CONFIG.canvasHeight - 20, player.value.y))
    }
  }

  const updateColdness = (dt: number) => {
    if (gameState.value === 'menu' || gameState.value === 'game_over') return
    
    const warmupRate = getWarmupRate(player.value.x, player.value.y)
    const coldnessDelta = (GAME_CONFIG.coldnessRate - warmupRate) * dt
    
    player.value.coldness = Math.max(0, Math.min(100, player.value.coldness + coldnessDelta))
    
    if (player.value.coldness >= 100) {
      gameState.value = 'game_over'
    }
  }

  const drillHole = (x: number, y: number) => {
    if (gameState.value !== 'playing') return
    
    const dist = Math.sqrt((player.value.x - x) ** 2 + (player.value.y - y) ** 2)
    if (dist > 80) return
    
    for (const hole of iceHoles.value) {
      const holeDist = Math.sqrt((hole.x - x) ** 2 + (hole.y - y) ** 2)
      if (holeDist < 60) return
    }
    
    const newHole: IceHole = {
      id: `hole_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      x,
      y,
      state: 'drilling',
      drillProgress: 0
    }
    
    iceHoles.value.push(newHole)
    gameState.value = 'drilling'
    fishing.value.currentHoleId = newHole.id
  }

  const updateDrilling = (dt: number) => {
    if (gameState.value !== 'drilling') return
    
    const hole = currentHole.value
    if (!hole) return
    
    hole.drillProgress += dt * 100 / (GAME_CONFIG.drillDuration / 1000)
    
    if (Math.random() < 0.3) {
      addIceParticle(hole.x, hole.y)
    }
    
    if (hole.drillProgress >= 100) {
      hole.state = 'ready'
      hole.drillProgress = 100
      gameState.value = 'playing'
    }
  }

  const startFishing = (holeId: string) => {
    if (gameState.value !== 'playing') return
    
    const bait = currentBait.value
    if (!bait || bait.count <= 0) return
    
    const hole = iceHoles.value.find(h => h.id === holeId)
    if (!hole || hole.state !== 'ready') return
    
    const dist = Math.sqrt((player.value.x - hole.x) ** 2 + (player.value.y - hole.y) ** 2)
    if (dist > 80) return
    
    bait.count--
    hole.state = 'fishing'
    
    fishing.value.currentHoleId = holeId
    fishing.value.baitId = bait.id
    fishing.value.isBiting = false
    fishing.value.biteProgress = 0
    
    const biteSpeedBonus = bait.biteSpeedBonus
    const baseTime = GAME_CONFIG.minBiteTime + Math.random() * (GAME_CONFIG.maxBiteTime - GAME_CONFIG.minBiteTime)
    fishing.value.biteTimer = baseTime * (1 - biteSpeedBonus)
    
    gameState.value = 'fishing'
  }

  const updateFishing = (dt: number) => {
    if (gameState.value !== 'fishing') return
    
    if (!fishing.value.isBiting) {
      fishing.value.biteTimer -= dt * 1000
      
      if (fishing.value.biteTimer <= 0) {
        fishing.value.isBiting = true
        fishing.value.biteProgress = 0
      }
    } else {
      fishing.value.biteProgress += dt * 100 / 2
      
      if (fishing.value.biteProgress >= 100) {
        startReeling()
      }
    }
  }

  const startReeling = () => {
    const bait = baits.value.find(b => b.id === fishing.value.baitId)
    const rareBonus = bait ? bait.rareFishBonus : 0
    
    const fish = getRandomFish(rareBonus)
    const weight = fish.minWeight + Math.random() * (fish.maxWeight - fish.minWeight)
    
    fishing.value.fish = fish
    fishing.value.fishWeight = weight
    fishing.value.tension = 50
    fishing.value.reelingProgress = 0
    fishing.value.fishDirection = 0
    fishing.value.fishStrength = fish.fightStrength
    
    gameState.value = 'reeling'
  }

  const reelIn = () => {
    if (gameState.value !== 'reeling') return
    fishing.value.tension = Math.min(100, fishing.value.tension + GAME_CONFIG.reelGain)
    fishing.value.reelingProgress += 0.5
  }

  const letLineOut = () => {
    if (gameState.value !== 'reeling') return
    fishing.value.tension = Math.max(0, fishing.value.tension - 15)
  }

  const updateReeling = (dt: number) => {
    if (gameState.value !== 'reeling') return
    
    fishing.value.fishDirection += (Math.random() - 0.5) * dt * 3
    fishing.value.fishDirection = Math.max(-1, Math.min(1, fishing.value.fishDirection))
    
    const fishPull = fishing.value.fishStrength * fishing.value.fishDirection * dt * 30
    fishing.value.tension += fishPull
    
    fishing.value.tension -= GAME_CONFIG.tensionDecay * dt * 0.5
    
    fishing.value.tension = Math.max(0, Math.min(100, fishing.value.tension))
    
    if (fishing.value.tension <= GAME_CONFIG.fishEscapesTension) {
      failFishing('escape')
      return
    }
    
    if (fishing.value.tension >= GAME_CONFIG.lineBreaksTension) {
      failFishing('break')
      return
    }
    
    if (fishing.value.reelingProgress >= 100) {
      successFishing()
    }
  }

  const failFishing = (reason: 'escape' | 'break') => {
    const hole = currentHole.value
    if (hole) {
      hole.state = 'fished'
    }
    
    comboCount.value = 0
    fishing.value.fish = null
    gameState.value = 'playing'
    
    if (reason === 'break') {
      player.value.coldness += 5
    }
  }

  const successFishing = () => {
    const hole = currentHole.value
    const fish = fishing.value.fish
    
    if (!fish || !hole) return
    
    const score = calculateFishScore(fish, fishing.value.fishWeight)
    const comboBonus = Math.floor(score * comboCount.value * 0.1)
    const totalScore = score + comboBonus
    
    player.value.score += totalScore
    comboCount.value++
    
    const caught: CaughtFish = {
      ...fish,
      weight: fishing.value.fishWeight,
      score: totalScore,
      caughtAt: Date.now()
    }
    
    caughtFish.value.push(caught)
    lastCaughtFish.value = caught
    
    hole.state = 'fished'
    
    if (player.value.score > highScore.value) {
      highScore.value = player.value.score
      localStorage.setItem('iceFishing_highScore', String(highScore.value))
    }
    
    gameState.value = 'result'
  }

  const closeResult = () => {
    lastCaughtFish.value = null
    gameState.value = 'playing'
  }

  const selectBait = (baitId: string) => {
    const bait = baits.value.find(b => b.id === baitId)
    if (bait && bait.count > 0) {
      selectedBaitId.value = baitId
    }
  }

  const addIceParticle = (x: number, y: number) => {
    for (let i = 0; i < 3; i++) {
      particles.value.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y + (Math.random() - 0.5) * 20,
        vx: (Math.random() - 0.5) * 100,
        vy: -50 - Math.random() * 100,
        life: 1,
        maxLife: 1,
        size: 3 + Math.random() * 5,
        color: '#c8e0f0',
        type: 'ice'
      })
    }
  }

  const updateParticles = (dt: number) => {
    for (let i = particles.value.length - 1; i >= 0; i--) {
      const p = particles.value[i]
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.vy += 200 * dt
      p.life -= dt
      
      if (p.life <= 0) {
        particles.value.splice(i, 1)
      }
    }
  }

  const spawnSnow = () => {
    if (Math.random() < 0.3) {
      particles.value.push({
        x: Math.random() * GAME_CONFIG.canvasWidth,
        y: -10,
        vx: (Math.random() - 0.5) * 20,
        vy: 30 + Math.random() * 30,
        life: 15,
        maxLife: 15,
        size: 2 + Math.random() * 4,
        color: 'rgba(255, 255, 255, 0.8)',
        type: 'snow'
      })
    }
  }

  const setKey = (key: string, pressed: boolean) => {
    if (pressed) {
      keys.value.add(key)
    } else {
      keys.value.delete(key)
    }
  }

  const updateGameTime = (dt: number) => {
    if (gameState.value !== 'menu' && gameState.value !== 'game_over') {
      gameTime.value += dt
    }
  }

  const backToMenu = () => {
    gameState.value = 'menu'
  }

  const restartGame = () => {
    startGame()
  }

  return {
    gameState,
    player,
    iceHoles,
    fishing,
    baits,
    selectedBaitId,
    caughtFish,
    lastCaughtFish,
    particles,
    highScore,
    gameTime,
    comboCount,
    currentBait,
    currentHole,
    coldnessLevel,
    startGame,
    updatePlayerPosition,
    updateColdness,
    drillHole,
    updateDrilling,
    startFishing,
    updateFishing,
    reelIn,
    letLineOut,
    updateReeling,
    closeResult,
    selectBait,
    updateParticles,
    spawnSnow,
    setKey,
    updateGameTime,
    backToMenu,
    restartGame
  }
})
