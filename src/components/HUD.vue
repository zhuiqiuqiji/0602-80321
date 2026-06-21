<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import { Thermometer, Trophy, Fish, Clock } from 'lucide-vue-next'

const gameStore = useGameStore()
const { player, coldnessLevel, gameTime, comboCount } = storeToRefs(gameStore)

const coldnessColor = computed(() => {
  const level = coldnessLevel.value
  if (level === 'warm') return 'bg-green-500'
  if (level === 'cool') return 'bg-blue-400'
  if (level === 'cold') return 'bg-blue-600'
  return 'bg-purple-600'
})

const coldnessText = computed(() => {
  const level = coldnessLevel.value
  if (level === 'warm') return '温暖'
  if (level === 'cool') return '微凉'
  if (level === 'cold') return '寒冷'
  return '极寒'
})

const formatTime = computed(() => {
  const seconds = Math.floor(gameTime.value)
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
})
</script>

<template>
  <div class="hud-panel">
    <div class="hud-item">
      <div class="hud-icon cold-icon">
        <Thermometer :size="20" />
      </div>
      <div class="hud-content">
        <div class="hud-label">体温</div>
        <div class="hud-bar-bg">
          <div
            class="hud-bar coldness-bar"
            :class="coldnessColor"
            :style="{ width: `${player.coldness}%` }"
          />
        </div>
        <div class="hud-value">{{ coldnessText }}</div>
      </div>
    </div>

    <div class="hud-item">
      <div class="hud-icon score-icon">
        <Trophy :size="20" />
      </div>
      <div class="hud-content">
        <div class="hud-label">分数</div>
        <div class="hud-score">{{ player.score.toLocaleString() }}</div>
      </div>
    </div>

    <div class="hud-item" v-if="comboCount > 1">
      <div class="hud-icon combo-icon">
        <Fish :size="20" />
      </div>
      <div class="hud-content">
        <div class="hud-label">连击</div>
        <div class="hud-combo">x{{ comboCount }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hud-panel {
  display: flex;
  gap: 12px;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.hud-item {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 120px;
}

.hud-icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  color: white;
}

.cold-icon {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
}

.score-icon {
  background: linear-gradient(135deg, #f093fb, #f5576c);
}

.combo-icon {
  background: linear-gradient(135deg, #43e97b, #38f9d7);
  animation: pulse 1s ease-in-out infinite;
}

.hud-content {
  flex: 1;
}

.hud-label {
  font-size: 11px;
  color: #888;
  margin-bottom: 2px;
}

.hud-bar-bg {
  height: 6px;
  background: #e0e0e0;
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 2px;
}

.hud-bar {
  height: 100%;
  border-radius: 3px;
  transition: width 0.3s ease;
}

.hud-value {
  font-size: 12px;
  font-weight: 600;
  color: #555;
}

.hud-score {
  font-size: 18px;
  font-weight: 700;
  color: #f5576c;
}

.hud-combo {
  font-size: 18px;
  font-weight: 700;
  color: #43e97b;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}
</style>
