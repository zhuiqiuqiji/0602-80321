import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { 
  GameState, Player, IceHole, FishingState, CaughtFish, Bait, Particle,
  WeatherState, IceState, MapData, PlayerEquipment, Tournament,
  SonarReading, WaterCurrent, WeatherType, Equipment,
  Drill, Rod, Sonar, Tent, Heater, FishingLine, FishRarity
} from '@/types/game'
import { GAME_CONFIG } from '@/data/gameConfig'
import { BAITS, DRILLS, RODS, LINES, SONARS, TENTS, HEATERS } from '@/data/equipment'
import { MAPS, getWeatherEffect, getWeatherDuration, getNextWeather, getMapById } from '@/data/maps'
import { getRandomFish, calculateFishScore } from '@/data/fish'
import { TOURNAMENTS, generateLeaderboard, calculateTournamentScore } from '@/data/tournaments'

export const useGameStore = defineStore('game', () => {
  const gameState = ref<GameState>('menu')
  const currentMapId = ref<string>('beginner_lake')
  
  const player = ref<Player>({
    x: GAME_CONFIG.canvasWidth / 2,
    y: GAME_CONFIG.canvasHeight / 2,
    coldness: 10,
    score: 0,
    speed: GAME_CONFIG.playerSpeed,
    money: 500,
    experience: 0,
    level: 1
  })
  
  const equipment = ref<PlayerEquipment>({
    drill: JSON.parse(JSON.stringify(DRILLS[0])),
    rod: JSON.parse(JSON.stringify(RODS[0])),
    sonar: null,
    tent: null,
    heater: null,
    line: JSON.parse(JSON.stringify(LINES[0])),
    baits: JSON.parse(JSON.stringify(BAITS)),
    owned: [
      JSON.parse(JSON.stringify(DRILLS[0])),
      JSON.parse(JSON.stringify(RODS[0])),
      JSON.parse(JSON.stringify(LINES[0]))
    ]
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
    fishStrength: 0,
    lineDepth: 0,
    targetDepth: 10,
    fishAltitude: 0,
    fishDistance: 0
  })
  
  const selectedBaitId = ref<string>('worm')
  const caughtFish = ref<CaughtFish[]>([])
  const lastCaughtFish = ref<CaughtFish | null>(null)
  const particles = ref<Particle[]>([])
  const keys = ref<Set<string>>(new Set())
  const highScore = ref<number>(parseInt(localStorage.getItem('iceFishing_highScore') || '0'))
  const gameTime = ref<number>(0)
  const comboCount = ref<number>(0)
  
  const weather = ref<WeatherState>({
    current: 'cloudy',
    duration: 90000,
    intensity: 0.5,
    nextChange: Date.now() + 90000
  })
  
  const ice = ref<IceState>({
    thickness: 30,
    stability: 0.8,
    temperature: -5
  })
  
  const waterCurrent = ref<WaterCurrent>({
    speed: 0.2,
    direction: 0,
    strength: 0.3
  })
  
  const activeTournament = ref<Tournament | null>(null)
  const tournamentScore = ref<number>(0)
  const tournamentFishCount = ref<number>(0)
  const tournamentWeight = ref<number>(0)

  const currentMap = computed<MapData | undefined>(() => getMapById(currentMapId.value))
  
  const currentBait = computed(() => 
    equipment.value.baits.find(b => b.id === selectedBaitId.value) || null
  )
  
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
  
  const experienceForNextLevel = computed(() => player.value.level * 100)
  
  const availableMaps = computed(() => 
    MAPS.filter(m => m.unlockLevel <= player.value.level)
  )
  
  const availableTournaments = computed(() => 
    TOURNAMENTS.filter(t => getMapById(t.mapId)?.unlockLevel !== undefined && 
      getMapById(t.mapId)!.unlockLevel <= player.value.level)
  )

  const getWarmupRate = (px: number, py: number): number => {
    let warmupRate = 0
    const map = currentMap.value
    if (!map) return warmupRate
    
    for (const spot of map.warmupSpots) {
      const dist = Math.sqrt((px - spot.x) ** 2 + (py - spot.y) ** 2)
      if (dist < spot.radius) {
        warmupRate = Math.max(warmupRate, (1 - dist / spot.radius) * 8)
      }
    }
    
    if (equipment.value.tent?.isSetup) {
      const tentX = player.value.x
      const tentY = player.value.y
      const dist = Math.sqrt((px - tentX) ** 2 + (py - tentY) ** 2)
      if (dist < 100) {
        warmupRate += equipment.value.tent.warmupRate * (1 - dist / 100)
      }
    }
    
    if (equipment.value.heater && equipment.value.heater.fuel > 0) {
      warmupRate += equipment.value.heater.warmupBonus
    }
    
    return warmupRate
  }

  const startGame = (mapId?: string) => {
    if (mapId) {
      const map = getMapById(mapId)
      if (!map) return
      if (map.unlockLevel > player.value.level) return
      currentMapId.value = mapId
    }
    
    const map = currentMap.value
    if (!map) return
    
    ice.value = {
      thickness: map.iceThickness,
      stability: 0.8,
      temperature: -5 - Math.random() * 10
    }
    
    waterCurrent.value = {
      speed: 0.1 + Math.random() * 0.3,
      direction: Math.random() * Math.PI * 2,
      strength: 0.2 + Math.random() * 0.4
    }
    
    player.value = {
      ...player.value,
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
      fishStrength: 0,
      lineDepth: 0,
      targetDepth: 10,
      fishAltitude: 0,
      fishDistance: 0
    }
    
    equipment.value.baits = JSON.parse(JSON.stringify(BAITS))
    selectedBaitId.value = 'worm'
    caughtFish.value = []
    lastCaughtFish.value = null
    particles.value = []
    gameTime.value = 0
    comboCount.value = 0
    
    if (equipment.value.tent) {
      equipment.value.tent.isSetup = false
    }
    
    gameState.value = 'playing'
  }

  const updatePlayerPosition = (dt: number) => {
    if (gameState.value !== 'playing') return
    
    const coldPenalty = player.value.coldness > 80 ? 0.5 : player.value.coldness > 60 ? 0.8 : 1
    const weatherEffect = weather.value.current === 'blizzard' ? 0.6 : weather.value.current === 'windy' ? 0.8 : 1
    const speed = player.value.speed * coldPenalty * weatherEffect
    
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
    
    const weatherMultiplier = getWeatherEffect(weather.value.current).coldnessMultiplier
    const tentProtection = equipment.value.tent?.isSetup ? (1 - equipment.value.tent.coldProtection) : 1
    
    const warmupRate = getWarmupRate(player.value.x, player.value.y)
    const coldnessDelta = (GAME_CONFIG.coldnessRate * weatherMultiplier * tentProtection - warmupRate) * dt
    
    player.value.coldness = Math.max(0, Math.min(100, player.value.coldness + coldnessDelta))
    
    if (player.value.coldness >= 100) {
      gameState.value = 'game_over'
    }
  }
  
  const updateWeather = (dt: number) => {
    weather.value.duration -= dt * 1000
    
    if (weather.value.duration <= 0) {
      const nextWeather = getNextWeather(weather.value.current)
      weather.value.current = nextWeather
      weather.value.duration = getWeatherDuration(nextWeather)
      weather.value.intensity = 0.3 + Math.random() * 0.7
      weather.value.nextChange = Date.now() + weather.value.duration
    }
  }
  
  const updateWaterCurrent = (dt: number) => {
    waterCurrent.value.direction += (Math.random() - 0.5) * dt * 0.5
    waterCurrent.value.speed = Math.max(0.05, Math.min(0.5, 
      waterCurrent.value.speed + (Math.random() - 0.5) * dt * 0.1))
    waterCurrent.value.strength = waterCurrent.value.speed * 2
  }
  
  const updateIceState = (dt: number) => {
    const weatherEffect = getWeatherEffect(weather.value.current)
    if (weather.value.current === 'blizzard') {
      ice.value.thickness += dt * 0.001
    }
    
    for (let i = iceHoles.value.length - 1; i >= 0; i--) {
      const hole = iceHoles.value[i]
      if (hole.state === 'fished' && Date.now() - hole.createdAt > 300000) {
        hole.state = 'frozen'
      }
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
    
    const map = currentMap.value
    if (!map) return
    
    const depth = map.minDepth + Math.random() * (map.maxDepth - map.minDepth)
    
    const newHole: IceHole = {
      id: `hole_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      x,
      y,
      state: 'drilling',
      drillProgress: 0,
      depth,
      current: {
        speed: waterCurrent.value.speed,
        direction: waterCurrent.value.direction + (Math.random() - 0.5) * 0.5,
        strength: waterCurrent.value.strength
      },
      createdAt: Date.now()
    }
    
    iceHoles.value.push(newHole)
    gameState.value = 'drilling'
    fishing.value.currentHoleId = newHole.id
    
    if (equipment.value.drill) {
      equipment.value.drill.fuel = Math.max(0, equipment.value.drill.fuel - 5)
    }
  }

  const updateDrilling = (dt: number) => {
    if (gameState.value !== 'drilling') return
    
    const hole = currentHole.value
    const drill = equipment.value.drill
    
    if (!hole || !drill) return
    
    if (drill.fuel <= 0) {
      gameState.value = 'playing'
      return
    }
    
    const drillSpeedMultiplier = drill.drillSpeed
    const iceThicknessMultiplier = ice.value.thickness / 30
    
    hole.drillProgress += dt * 100 / (GAME_CONFIG.drillDuration / 1000) * drillSpeedMultiplier / iceThicknessMultiplier
    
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
    fishing.value.targetDepth = bait.depthBonus || hole.depth / 2
    fishing.value.lineDepth = 0
    
    const baitBonus = bait.biteSpeedBonus
    const weatherEffect = getWeatherEffect(weather.value.current).biteRateMultiplier
    const lineVisibility = equipment.value.line?.visibility || 0.5
    
    const baseTime = GAME_CONFIG.minBiteTime + Math.random() * (GAME_CONFIG.maxBiteTime - GAME_CONFIG.minBiteTime)
    fishing.value.biteTimer = baseTime * (1 - baitBonus) * (1 + lineVisibility * 0.3) / weatherEffect
    
    gameState.value = 'fishing'
  }

  const updateFishing = (dt: number) => {
    if (gameState.value !== 'fishing') return
    
    const rod = equipment.value.rod
    const line = equipment.value.line
    
    if (fishing.value.lineDepth < fishing.value.targetDepth) {
      fishing.value.lineDepth = Math.min(fishing.value.targetDepth, 
        fishing.value.lineDepth + dt * 5)
    }
    
    if (!fishing.value.isBiting) {
      fishing.value.biteTimer -= dt * 1000
      
      if (fishing.value.biteTimer <= 0) {
        const sensitivity = rod?.sensitivity || 1
        if (Math.random() < sensitivity * 0.8) {
          fishing.value.isBiting = true
          fishing.value.biteProgress = 0
        } else {
          fishing.value.biteTimer = 2000 + Math.random() * 3000
        }
      }
    } else {
      const fish = fishing.value.fish
      const behaviorMultiplier = fish ? 
        (fish.behavior === 'aggressive' ? 1.5 : fish.behavior === 'shy' ? 0.6 : 1) : 1
      
      fishing.value.biteProgress += dt * 100 / 2 * behaviorMultiplier
      
      if (fishing.value.biteProgress >= 100) {
        startReeling()
      }
    }
    
    if (Math.random() < 0.1) {
      addWaterParticle(
        currentHole.value?.x || player.value.x,
        currentHole.value?.y || player.value.y
      )
    }
  }

  const startReeling = () => {
    const bait = equipment.value.baits.find(b => b.id === fishing.value.baitId)
    const rareBonus = bait ? bait.rareFishBonus : 0
    const hole = currentHole.value
    const map = currentMap.value
    
    if (!hole || !map) return
    
    const fish = getRandomFish(rareBonus, hole.depth, weather.value.current)
    const weight = fish.minWeight + Math.random() * (fish.maxWeight - fish.minWeight)
    
    const lineStrength = equipment.value.line?.strength || 1
    const maxTension = GAME_CONFIG.maxTension * lineStrength
    
    fishing.value.fish = fish
    fishing.value.fishWeight = weight
    fishing.value.tension = 50
    fishing.value.reelingProgress = 0
    fishing.value.fishDirection = 0
    fishing.value.fishStrength = fish.fightStrength
    fishing.value.fishAltitude = hole.depth
    fishing.value.fishDistance = 0
    
    gameState.value = 'reeling'
  }

  const reelIn = (dt: number = 0.016) => {
    if (gameState.value !== 'reeling') return
    
    const rod = equipment.value.rod
    const line = equipment.value.line
    
    const reelSpeed = rod?.reelSpeed || 1
    const reelGain = GAME_CONFIG.reelGain * reelSpeed
    
    fishing.value.tension = Math.min(100, fishing.value.tension + reelGain)
    fishing.value.reelingProgress += 0.5 * reelSpeed
    fishing.value.fishAltitude = Math.max(0, fishing.value.fishAltitude - dt * reelSpeed * 2)
  }

  const letLineOut = (dt: number = 0.016) => {
    if (gameState.value !== 'reeling') return
    
    const rod = equipment.value.rod
    const line = equipment.value.line
    
    const maxTension = GAME_CONFIG.maxTension * (line?.strength || 1)
    const tensionReduction = 15 / (line?.stretch || 1)
    
    fishing.value.tension = Math.max(0, fishing.value.tension - tensionReduction)
    fishing.value.fishAltitude = Math.min(currentHole.value?.depth || 10, 
      fishing.value.fishAltitude + dt * 3)
  }

  const updateReeling = (dt: number) => {
    if (gameState.value !== 'reeling') return
    
    const fish = fishing.value.fish
    const line = equipment.value.line
    const rod = equipment.value.rod
    const hole = currentHole.value
    
    if (!fish || !line || !rod || !hole) return
    
    const lineStrength = line.strength
    const maxTension = GAME_CONFIG.maxTension * lineStrength
    const lineBreakTension = GAME_CONFIG.lineBreaksTension * lineStrength
    const fishEscapeTension = GAME_CONFIG.fishEscapesTension / lineStrength
    
    const currentInfluence = hole.current.strength * Math.sin(hole.current.direction) * dt * 10
    fishing.value.fishDirection += (Math.random() - 0.5) * dt * 3 + currentInfluence * 0.1
    fishing.value.fishDirection = Math.max(-1, Math.min(1, fishing.value.fishDirection))
    
    const sizeMultiplier = fish.size === 'monster' ? 1.5 : 
                          fish.size === 'huge' ? 1.3 :
                          fish.size === 'large' ? 1.1 : 1
    
    const fishPull = fishing.value.fishStrength * fishing.value.fishDirection * dt * 30 * sizeMultiplier
    fishing.value.tension += fishPull
    
    const tensionDecay = GAME_CONFIG.tensionDecay * dt * 0.5 * (1 / line.stretch)
    fishing.value.tension -= tensionDecay
    
    const currentPull = hole.current.strength * dt * 5
    fishing.value.tension += currentPull
    
    fishing.value.tension = Math.max(0, Math.min(100, fishing.value.tension))
    
    if (fishing.value.tension <= fishEscapeTension) {
      failFishing('escape')
      return
    }
    
    if (fishing.value.tension >= lineBreakTension) {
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
    const map = currentMap.value
    
    if (!fish || !hole || !map) return
    
    const score = calculateFishScore(fish, fishing.value.fishWeight)
    const comboBonus = Math.floor(score * comboCount.value * 0.1)
    const totalScore = score + comboBonus
    
    player.value.score += totalScore
    player.value.experience += Math.floor(totalScore / 10)
    player.value.money += Math.floor(totalScore / 5)
    
    if (player.value.experience >= experienceForNextLevel.value) {
      player.value.experience -= experienceForNextLevel.value
      player.value.level++
    }
    
    comboCount.value++
    
    const caught: CaughtFish = {
      ...fish,
      weight: fishing.value.fishWeight,
      score: totalScore,
      caughtAt: Date.now(),
      depth: hole.depth,
      mapId: map.id
    }
    
    caughtFish.value.push(caught)
    lastCaughtFish.value = caught
    
    hole.state = 'fished'
    
    if (player.value.score > highScore.value) {
      highScore.value = player.value.score
      localStorage.setItem('iceFishing_highScore', String(highScore.value))
    }
    
    if (activeTournament.value) {
      const tScore = calculateTournamentScore(
        fish, 
        fishing.value.fishWeight, 
        activeTournament.value.targetFish,
        activeTournament.value.minWeight
      )
      tournamentScore.value += tScore
      tournamentFishCount.value++
      tournamentWeight.value += fishing.value.fishWeight
    }
    
    gameState.value = 'result'
  }

  const getSonarReading = (): SonarReading | null => {
    const sonar = equipment.value.sonar
    const hole = currentHole.value
    
    if (!sonar || !hole || sonar.battery <= 0) return null
    
    sonar.battery = Math.max(0, sonar.battery - 0.1)
    
    const depth = hole.depth
    const accuracy = sonar.accuracy
    const hasFish = Math.random() < 0.6 * accuracy
    const fishCount = hasFish ? Math.floor(Math.random() * 5) + 1 : 0
    
    const sizes: Array<'tiny' | 'small' | 'medium' | 'large' | 'huge' | 'monster'> = 
      ['tiny', 'small', 'medium', 'large', 'huge', 'monster']
    const fishSizes = Array.from({ length: fishCount }, () => 
      sizes[Math.floor(Math.random() * sizes.length)]
    )
    const fishDepths = Array.from({ length: fishCount }, () => 
      Math.random() * depth
    )
    
    const rarities: FishRarity[] = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic']
    const fish = Array.from({ length: fishCount }, (_, i) => ({
      size: fishSizes[i],
      depth: fishDepths[i],
      rarity: rarities[Math.floor(Math.random() * 3)]
    }))
    
    return {
      depth,
      hasFish,
      fishCount,
      fishSizes,
      fishDepths,
      waterTemp: 2 - Math.random() * 4,
      fish
    }
  }

  const closeResult = () => {
    lastCaughtFish.value = null
    gameState.value = 'playing'
  }

  const selectBait = (baitId: string) => {
    const bait = equipment.value.baits.find(b => b.id === baitId)
    if (bait && bait.count > 0) {
      selectedBaitId.value = baitId
    }
  }
  
  const equipItem = (item: Equipment) => {
    if ('drillSpeed' in item) {
      equipment.value.drill = item as Drill
    } else if ('maxTension' in item) {
      equipment.value.rod = item as Rod
    } else if ('range' in item) {
      equipment.value.sonar = item as Sonar
    } else if ('warmupRate' in item) {
      equipment.value.tent = item as Tent
    } else if ('warmupBonus' in item) {
      equipment.value.heater = item as Heater
    } else if ('strength' in item && 'visibility' in item) {
      equipment.value.line = item as FishingLine
    }
  }
  
  const buyItem = (item: Equipment, price: number): boolean => {
    if (player.value.money < price) return false
    
    player.value.money -= price
    equipment.value.owned.push(JSON.parse(JSON.stringify(item)))
    return true
  }
  
  const setupTent = () => {
    if (!equipment.value.tent) return
    equipment.value.tent.isSetup = !equipment.value.tent.isSetup
  }
  
  const refuelEquipment = () => {
    if (equipment.value.drill) {
      const cost = Math.ceil((equipment.value.drill.maxFuel - equipment.value.drill.fuel) * 0.5)
      if (player.value.money >= cost) {
        player.value.money -= cost
        equipment.value.drill.fuel = equipment.value.drill.maxFuel
      }
    }
    if (equipment.value.heater) {
      const cost = Math.ceil((equipment.value.heater.maxFuel - equipment.value.heater.fuel) * 0.8)
      if (player.value.money >= cost) {
        player.value.money -= cost
        equipment.value.heater.fuel = equipment.value.heater.maxFuel
      }
    }
    if (equipment.value.sonar) {
      const cost = Math.ceil((equipment.value.sonar.maxBattery - equipment.value.sonar.battery) * 0.3)
      if (player.value.money >= cost) {
        player.value.money -= cost
        equipment.value.sonar.battery = equipment.value.sonar.maxBattery
      }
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
  
  const addWaterParticle = (x: number, y: number) => {
    particles.value.push({
      x: x + (Math.random() - 0.5) * 15,
      y: y + (Math.random() - 0.5) * 15,
      vx: (Math.random() - 0.5) * 30,
      vy: -20 - Math.random() * 30,
      life: 0.8,
      maxLife: 0.8,
      size: 2 + Math.random() * 3,
      color: 'rgba(100, 180, 220, 0.6)',
      type: 'water'
    })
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
    const weatherIntensity = getWeatherEffect(weather.value.current).visibility
    const spawnRate = weather.value.current === 'blizzard' ? 0.8 :
                      weather.value.current === 'snowy' ? 0.5 :
                      weather.value.current === 'windy' ? 0.2 : 0.1
    
    if (Math.random() < spawnRate) {
      const wind = weather.value.current === 'windy' || weather.value.current === 'blizzard' ? 
        (Math.random() - 0.5) * 100 : 0
      
      particles.value.push({
        x: Math.random() * GAME_CONFIG.canvasWidth,
        y: -10,
        vx: wind + (Math.random() - 0.5) * 20,
        vy: 30 + Math.random() * 30 + (weather.value.current === 'blizzard' ? 40 : 0),
        life: 15,
        maxLife: 15,
        size: 2 + Math.random() * 4 + (weather.value.current === 'blizzard' ? 3 : 0),
        color: weather.value.current === 'blizzard' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.8)',
        type: 'snow'
      })
    }
  }

  const startTournament = (tournamentId: string) => {
    const tournament = TOURNAMENTS.find(t => t.id === tournamentId)
    if (!tournament) return
    
    if (player.value.money < tournament.entryFee) return
    
    player.value.money -= tournament.entryFee
    
    activeTournament.value = {
      ...tournament,
      state: 'active',
      timeRemaining: tournament.duration,
      startTime: Date.now(),
      leaderboard: [],
      playerRank: -1
    }
    
    tournamentScore.value = 0
    tournamentFishCount.value = 0
    tournamentWeight.value = 0
    
    startGame(tournament.mapId)
  }
  
  const updateTournament = (dt: number) => {
    if (!activeTournament.value || activeTournament.value.state !== 'active') return
    
    activeTournament.value.timeRemaining -= dt
    
    if (activeTournament.value.timeRemaining <= 0) {
      endTournament()
    }
  }
  
  const endTournament = () => {
    if (!activeTournament.value) return
    
    activeTournament.value.state = 'finished'
    activeTournament.value.leaderboard = generateLeaderboard(
      activeTournament.value,
      tournamentScore.value,
      tournamentFishCount.value,
      tournamentWeight.value
    )
    
    activeTournament.value.playerRank = activeTournament.value.leaderboard
      .findIndex(e => e.playerName === '你') + 1
    
    if (activeTournament.value.playerRank > 0 && activeTournament.value.playerRank <= 3) {
      const prizes = [0.5, 0.3, 0.2]
      const prize = Math.floor(activeTournament.value.prizePool * prizes[activeTournament.value.playerRank - 1])
      player.value.money += prize
    }
    
    gameState.value = 'tournament'
  }
  
  const exitTournament = () => {
    activeTournament.value = null
    gameState.value = 'menu'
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
  
  const setGameState = (state: GameState) => {
    gameState.value = state
  }
  
  const selectMap = (mapId: string) => {
    currentMapId.value = mapId
  }

  const backToMenu = () => {
    gameState.value = 'menu'
    activeTournament.value = null
  }

  const restartGame = () => {
    startGame(currentMapId.value)
  }

  return {
    gameState,
    player,
    equipment,
    iceHoles,
    fishing,
    selectedBaitId,
    caughtFish,
    lastCaughtFish,
    particles,
    highScore,
    gameTime,
    comboCount,
    weather,
    ice,
    waterCurrent,
    currentMap,
    currentMapId,
    activeTournament,
    tournamentScore,
    tournamentFishCount,
    tournamentWeight,
    experienceForNextLevel,
    availableMaps,
    availableTournaments,
    currentBait,
    currentHole,
    coldnessLevel,
    startGame,
    updatePlayerPosition,
    updateColdness,
    updateWeather,
    updateWaterCurrent,
    updateIceState,
    drillHole,
    updateDrilling,
    startFishing,
    updateFishing,
    startReeling,
    reelIn,
    letLineOut,
    updateReeling,
    failFishing,
    successFishing,
    getSonarReading,
    closeResult,
    selectBait,
    equipItem,
    buyItem,
    setupTent,
    refuelEquipment,
    updateParticles,
    spawnSnow,
    startTournament,
    updateTournament,
    endTournament,
    exitTournament,
    setKey,
    updateGameTime,
    setGameState,
    selectMap,
    backToMenu,
    restartGame
  }
})
