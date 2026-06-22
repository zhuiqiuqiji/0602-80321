<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { GAME_CONFIG, WARMUP_SPOTS } from '@/data/gameConfig'
import { storeToRefs } from 'pinia'

const gameStore = useGameStore()
const { gameState, player, iceHoles, fishing, particles, coldnessLevel } = storeToRefs(gameStore)

const canvasRef = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let animationId: number = 0
let lastTime = 0

const initCanvas = () => {
  if (!canvasRef.value) return
  ctx = canvasRef.value.getContext('2d')
  canvasRef.value.width = GAME_CONFIG.canvasWidth
  canvasRef.value.height = GAME_CONFIG.canvasHeight
}

const gameLoop = (timestamp: number) => {
  if (!lastTime) lastTime = timestamp
  const dt = Math.min((timestamp - lastTime) / 1000, 0.1)
  lastTime = timestamp

  gameStore.updatePlayerPosition(dt)
  gameStore.updateColdness(dt)
  gameStore.updateDrilling(dt)
  gameStore.updateFishing(dt)
  gameStore.updateReeling(dt)
  gameStore.updateParticles(dt)
  gameStore.updateGameTime(dt)
  gameStore.updateWeather(dt)
  gameStore.updateWaterCurrent(dt)
  gameStore.updateIceState(dt)
  gameStore.updateTournament(dt)
  gameStore.spawnSnow()

  render()

  animationId = requestAnimationFrame(gameLoop)
}

const render = () => {
  if (!ctx || !canvasRef.value) return

  ctx.clearRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.canvasHeight)

  drawIceBackground()
  drawWarmupSpots()
  drawIceCracks()
  drawIceHoles()
  drawFishingLine()
  drawPlayer()
  drawParticles()
  drawColdnessOverlay()
}

const drawIceBackground = () => {
  if (!ctx) return
  
  const gradient = ctx.createRadialGradient(
    GAME_CONFIG.canvasWidth / 2,
    GAME_CONFIG.canvasHeight / 2,
    100,
    GAME_CONFIG.canvasWidth / 2,
    GAME_CONFIG.canvasHeight / 2,
    500
  )
  gradient.addColorStop(0, '#d8eef7')
  gradient.addColorStop(0.5, '#b8d8e8')
  gradient.addColorStop(1, '#98c0d8')
  
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.canvasHeight)

  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'
  for (let i = 0; i < 50; i++) {
    const x = (i * 137) % GAME_CONFIG.canvasWidth
    const y = (i * 97) % GAME_CONFIG.canvasHeight
    const size = 2 + (i % 5)
    ctx.beginPath()
    ctx.arc(x, y, size, 0, Math.PI * 2)
    ctx.fill()
  }
}

const drawWarmupSpots = () => {
  if (!ctx) return
  
  for (const spot of WARMUP_SPOTS) {
    const gradient = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, spot.radius)
    gradient.addColorStop(0, 'rgba(255, 180, 100, 0.3)')
    gradient.addColorStop(0.5, 'rgba(255, 150, 80, 0.15)')
    gradient.addColorStop(1, 'rgba(255, 120, 60, 0)')
    
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(spot.x, spot.y, spot.radius, 0, Math.PI * 2)
    ctx.fill()

    if (spot.name === '篝火') {
      ctx.fillStyle = '#8B4513'
      ctx.fillRect(spot.x - 15, spot.y + 10, 30, 6)
      
      const flicker = Math.sin(Date.now() / 100) * 3
      ctx.fillStyle = '#ff6b35'
      ctx.beginPath()
      ctx.moveTo(spot.x - 10, spot.y + 8)
      ctx.quadraticCurveTo(spot.x, spot.y - 20 - flicker, spot.x + 10, spot.y + 8)
      ctx.fill()
      
      ctx.fillStyle = '#ffdd00'
      ctx.beginPath()
      ctx.moveTo(spot.x - 5, spot.y + 5)
      ctx.quadraticCurveTo(spot.x, spot.y - 10 - flicker * 0.5, spot.x + 5, spot.y + 5)
      ctx.fill()
    } else {
      ctx.fillStyle = '#5a3d2b'
      ctx.beginPath()
      ctx.moveTo(spot.x - 25, spot.y + 15)
      ctx.lineTo(spot.x, spot.y - 20)
      ctx.lineTo(spot.x + 25, spot.y + 15)
      ctx.closePath()
      ctx.fill()
      
      ctx.fillStyle = '#3d2817'
      ctx.fillRect(spot.x - 8, spot.y, 16, 15)
    }
  }
}

const drawIceCracks = () => {
  if (!ctx) return
  
  ctx.strokeStyle = 'rgba(100, 150, 200, 0.15)'
  ctx.lineWidth = 1
  
  const cracks = [
    [[50, 100], [120, 180], [180, 140], [250, 200]],
    [[800, 50], [850, 120], [900, 80]],
    [[100, 450], [180, 500], [220, 480], [280, 530]],
    [[700, 500], [780, 550], [820, 520]],
    [[400, 80], [480, 120], [520, 90], [580, 150]]
  ]
  
  for (const crack of cracks) {
    ctx.beginPath()
    ctx.moveTo(crack[0][0], crack[0][1])
    for (let i = 1; i < crack.length; i++) {
      ctx.lineTo(crack[i][0], crack[i][1])
    }
    ctx.stroke()
  }
}

const drawIceHoles = () => {
  if (!ctx) return
  
  for (const hole of iceHoles.value) {
    if (hole.state === 'drilling') {
      const progress = hole.drillProgress / 100
      const radius = 5 + progress * 20
      
      ctx.strokeStyle = 'rgba(100, 150, 200, 0.5)'
      ctx.lineWidth = 2
      ctx.setLineDash([5, 5])
      ctx.beginPath()
      ctx.arc(hole.x, hole.y, 25, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])
      
      ctx.fillStyle = '#3a6b8a'
      ctx.beginPath()
      ctx.arc(hole.x, hole.y, radius, 0, Math.PI * 2)
      ctx.fill()
    } else {
      ctx.fillStyle = '#2a5a7a'
      ctx.beginPath()
      ctx.arc(hole.x, hole.y, 22, 0, Math.PI * 2)
      ctx.fill()
      
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'
      ctx.lineWidth = 2
      ctx.stroke()
      
      if (hole.state === 'fishing') {
        ctx.fillStyle = 'rgba(100, 180, 220, 0.3)'
        const rippleSize = 25 + Math.sin(Date.now() / 300) * 3
        ctx.beginPath()
        ctx.arc(hole.x, hole.y, rippleSize, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }
}

const drawFishingLine = () => {
  if (!ctx || gameState.value !== 'fishing' && gameState.value !== 'reeling') return
  if (!fishing.value.currentHoleId) return
  
  const hole = iceHoles.value.find(h => h.id === fishing.value.currentHoleId)
  if (!hole) return
  
  ctx.strokeStyle = '#555'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(player.value.x, player.value.y - 10)
  
  const midX = (player.value.x + hole.x) / 2
  const midY = Math.min(player.value.y, hole.y) - 20
  ctx.quadraticCurveTo(midX, midY, hole.x, hole.y)
  ctx.stroke()
  
  if (gameState.value === 'reeling' && fishing.value.fish) {
    const fishX = hole.x + Math.sin(Date.now() / 200) * fishing.value.fishDirection * 15
    const fishY = hole.y + 5 + Math.cos(Date.now() / 150) * 3
    
    ctx.fillStyle = fishing.value.fish.color
    ctx.beginPath()
    ctx.ellipse(fishX, fishY, 12, 6, 0, 0, Math.PI * 2)
    ctx.fill()
    
    ctx.fillStyle = fishing.value.fish.bellyColor
    ctx.beginPath()
    ctx.ellipse(fishX, fishY + 2, 8, 3, 0, 0, Math.PI * 2)
    ctx.fill()
  }
}

const drawPlayer = () => {
  if (!ctx) return
  
  const px = player.value.x
  const py = player.value.y
  
  ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'
  ctx.beginPath()
  ctx.ellipse(px, py + 15, 18, 6, 0, 0, Math.PI * 2)
  ctx.fill()
  
  ctx.fillStyle = '#d35400'
  ctx.beginPath()
  ctx.arc(px, py, 16, 0, Math.PI * 2)
  ctx.fill()
  
  ctx.fillStyle = '#2980b9'
  ctx.beginPath()
  ctx.arc(px, py - 3, 14, Math.PI, Math.PI * 2)
  ctx.fill()
  
  ctx.fillStyle = '#f5deb3'
  ctx.beginPath()
  ctx.arc(px, py - 5, 10, 0, Math.PI * 2)
  ctx.fill()
  
  ctx.fillStyle = '#8b4513'
  ctx.beginPath()
  ctx.arc(px, py - 10, 10, Math.PI, Math.PI * 2)
  ctx.fill()
  
  ctx.fillStyle = '#cd853f'
  ctx.fillRect(px - 12, py - 12, 24, 4)
  
  ctx.fillStyle = '#333'
  ctx.beginPath()
  ctx.arc(px - 4, py - 5, 2, 0, Math.PI * 2)
  ctx.arc(px + 4, py - 5, 2, 0, Math.PI * 2)
  ctx.fill()
}

const drawParticles = () => {
  if (!ctx) return
  
  for (const p of particles.value) {
    const alpha = p.life / p.maxLife
    ctx.fillStyle = p.type === 'snow' ? `rgba(255, 255, 255, ${alpha * 0.8})` : p.color
    ctx.globalAlpha = alpha
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

const drawColdnessOverlay = () => {
  if (!ctx) return
  
  const coldness = player.value.coldness
  
  if (coldness > 30) {
    const intensity = (coldness - 30) / 70
    const gradient = ctx.createRadialGradient(
      GAME_CONFIG.canvasWidth / 2,
      GAME_CONFIG.canvasHeight / 2,
      100,
      GAME_CONFIG.canvasWidth / 2,
      GAME_CONFIG.canvasHeight / 2,
      400
    )
    gradient.addColorStop(0, 'rgba(150, 200, 255, 0)')
    gradient.addColorStop(1, `rgba(100, 180, 255, ${intensity * 0.4})`)
    
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.canvasHeight)
  }
  
  if (coldness > 70) {
    const frostIntensity = (coldness - 70) / 30
    ctx.strokeStyle = `rgba(200, 230, 255, ${frostIntensity * 0.6})`
    ctx.lineWidth = 40
    
    ctx.beginPath()
    const sides = 20
    for (let i = 0; i <= sides; i++) {
      const angle = (i / sides) * Math.PI * 2
      const r = 380 + Math.sin(i * 3 + Date.now() / 1000) * 20
      const x = GAME_CONFIG.canvasWidth / 2 + Math.cos(angle) * r
      const y = GAME_CONFIG.canvasHeight / 2 + Math.sin(angle) * r
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.stroke()
  }
}

const handleCanvasClick = (e: MouseEvent) => {
  if (!canvasRef.value || gameState.value !== 'playing') return
  
  const rect = canvasRef.value.getBoundingClientRect()
  const scaleX = GAME_CONFIG.canvasWidth / rect.width
  const scaleY = GAME_CONFIG.canvasHeight / rect.height
  const x = (e.clientX - rect.left) * scaleX
  const y = (e.clientY - rect.top) * scaleY
  
  for (const hole of iceHoles.value) {
    const dist = Math.sqrt((hole.x - x) ** 2 + (hole.y - y) ** 2)
    if (dist < 30 && hole.state === 'ready') {
      gameStore.startFishing(hole.id)
      return
    }
  }
  
  gameStore.drillHole(x, y)
}

const handleKeyDown = (e: KeyboardEvent) => {
  gameStore.setKey(e.code, true)
  
  if (gameState.value === 'reeling') {
    if (e.code === 'Space') {
      e.preventDefault()
      gameStore.reelIn()
    }
  }
}

const handleKeyUp = (e: KeyboardEvent) => {
  gameStore.setKey(e.code, false)
}

onMounted(() => {
  initCanvas()
  lastTime = 0
  animationId = requestAnimationFrame(gameLoop)
  
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('keyup', handleKeyUp)
})

onUnmounted(() => {
  cancelAnimationFrame(animationId)
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('keyup', handleKeyUp)
})
</script>

<template>
  <canvas
    ref="canvasRef"
    class="game-canvas rounded-xl shadow-2xl cursor-pointer"
    @click="handleCanvasClick"
  />
</template>

<style scoped>
.game-canvas {
  display: block;
  max-width: 100%;
  height: auto;
  image-rendering: crisp-edges;
}
</style>
