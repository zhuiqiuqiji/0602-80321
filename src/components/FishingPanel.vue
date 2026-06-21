<script setup lang="ts">import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import { Gauge, Fish } from 'lucide-vue-next'
import { RARITY_COLORS, RARITY_NAMES } from '@/data/fish'

const gameStore = useGameStore()
const { fishing, gameState } = storeToRefs(gameStore)

const isReeling = computed(() => gameState.value === 'reeling')
const isFishing = computed(() => gameState.value === 'fishing')

const tensionColor = computed(() => {
  const t = fishing.value.tension
  if (t < 30) return 'text-green-500'
  if (t < 60) return 'text-yellow-500'
  if (t < 80) return 'text-orange-500'
  return 'text-red-500'
})

const tensionBgColor = computed(() => {
  const t = fishing.value.tension
  if (t < 30) return 'bg-green-500'
  if (t < 60) return 'bg-yellow-500'
  if (t < 80) return 'bg-orange-500'
  return 'bg-red-500'
})

const fishRarityColor = computed(() => {
  if (!fishing.value.fish) return '#888'
  return RARITY_COLORS[fishing.value.fish.rarity] || '#888'
})

const fishRarityName = computed(() => {
  if (!fishing.value.fish) return ''
  return RARITY_NAMES[fishing.value.fish.rarity] || ''
})

const handleReelStart = () => {
  if (gameState.value === 'reeling') {
    gameStore.reelIn()
  }
}

const handleLetOutStart = () => {
  if (gameState.value === 'reeling') {
    gameStore.letLineOut()
  }
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.code === 'Space' && gameState.value === 'reeling') {
    e.preventDefault()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('keyup', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('keyup', handleKeyDown)
})
</script>

<template>
  <div class="fishing-panel">
    <template v-if="isFishing && !isReeling">
      <div class="panel-title">
      🎣 钓鱼中...
      </div>
      <div class="waiting-section">
        <div class="waiting-text">
          <span v-if="!fishing.isBiting">等待鱼上钩</span>
          <span v-else class="biting-text">有鱼咬钩！</span>
        </div>
        <div class="bite-indicator">
          <div
            class="bite-progress"
            :style="{ width: `${fishing.biteProgress}%` }"
          />
        </div>
        <div class="hint-text" v-if="fishing.isBiting">
          准备收线！
        </div>
      </div>
    </template>

    <template v-else-if="isReeling">
      <div class="panel-title reeling-title">
        <Fish :size="20" />
        收线搏斗！
      </div>

      <div v-if="fishing.fish" class="fish-info">
        <div class="fish-rarity" :style="{ color: fishRarityColor }">
          {{ fishRarityName }}
        </div>
        <div class="fish-name">{{ fishing.fish.name }}</div>
      </div>

      <div class="tension-section">
        <div class="tension-header">
          <Gauge :size="16" />
          <span>鱼线张力</span>
        </div>
        <div class="tension-bar-bg">
          <div class="tension-bar" :class="tensionBgColor" :style="{ width: `${fishing.tension}%` }" />
          <div class="danger-zone escape-zone" style="left: 0; width: 15%" />
          <div class="danger-zone break-zone" style="right: 0; width: 10%" />
        </div>
        <div class="tension-labels">
          <span class="escape-label">鱼逃脱</span>
          <span class="safe-label">安全区</span>
          <span class="break-label">鱼线断</span>
        </div>
      </div>

      <div class="progress-section">
        <div class="progress-label">收线进度</div>
        <div class="progress-bar-bg">
          <div class="progress-bar" :style="{ width: `${fishing.reelingProgress}%` }" />
        </div>
      </div>

      <div class="reel-controls">
        <button class="reel-btn let-out-btn" @mousedown="handleLetOutStart">
          ⬇ 放线
        </button>
        <button class="reel-btn reel-in-btn" @mousedown="handleReelStart">
          ⬆ 收线 (空格)
        </button>
      </div>

      <div class="hint-text">
        按住空格收线，注意张力太高鱼线会断！
      </div>
    </template>
  </div>
</template>

<style scoped>
.fishing-panel {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  min-width: 280px;
}

.panel-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 700;
  color: #333;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #f0f0f0;
}

.reeling-title {
  color: #667eea;
}

.waiting-section {
  text-align: center;
}

.waiting-text {
  font-size: 16px;
  color: #666;
  margin-bottom: 12px;
}

.biting-text {
  color: #f59e0b;
  font-weight: 600;
  animation: pulse 0.5s ease-in-out infinite;
}

.bite-indicator {
  height: 8px;
  background: #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
}

.bite-progress {
  height: 100%;
  background: linear-gradient(90deg, #4facfe, #00f2fe);
  border-radius: 4px;
  transition: width 0.1s linear;
}

.fish-info {
  text-align: center;
  margin-bottom: 16px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 10px;
}

.fish-rarity {
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 4px;
}

.fish-name {
  font-size: 20px;
  font-weight: 700;
  color: #333;
}

.tension-section {
  margin-bottom: 16px;
}

.tension-header {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #555;
  margin-bottom: 8px;
}

.tension-bar-bg {
  position: relative;
  height: 12px;
  background: #e0e0e0;
  border-radius: 6px;
  overflow: hidden;
}

.tension-bar {
  height: 100%;
  border-radius: 6px;
  transition: width 0.05s ease-out;
}

.danger-zone {
  position: absolute;
  top: 0;
  bottom: 0;
  background: rgba(255, 0, 0, 0.15);
}

.tension-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
  font-size: 10px;
  color: #999;
}

.escape-label {
  color: #ef4444;
}

.safe-label {
  color: #22c55e;
}

.break-label {
  color: #ef4444;
}

.progress-section {
  margin-bottom: 16px;
}

.progress-label {
  font-size: 14px;
  font-weight: 600;
  color: #555;
  margin-bottom: 8px;
}

.progress-bar-bg {
  height: 10px;
  background: #e0e0e0;
  border-radius: 5px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #43e97b, #38f9d7);
  border-radius: 5px;
  transition: width 0.1s ease-out;
}

.reel-controls {
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
}

.reel-btn {
  flex: 1;
  padding: 14px 16px;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.let-out-btn {
  background: linear-gradient(135deg, #74b9ff, #0984e3);
  color: white;
}

.let-out-btn:hover {
  transform: scale(1.02);
}

.let-out-btn:active {
  transform: scale(0.98);
  opacity: 0.9;
}

.reel-in-btn {
  background: linear-gradient(135deg, #fd79a8, #e84393);
  color: white;
}

.reel-in-btn:hover {
  transform: scale(1.02);
}

.reel-in-btn:active {
  transform: scale(0.98);
  opacity: 0.9;
}

.hint-text {
  font-size: 12px;
  color: #999;
  text-align: center;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}
</style>
