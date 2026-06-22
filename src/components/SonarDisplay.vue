<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import { Radio, Fish, Waves } from 'lucide-vue-next'

const gameStore = useGameStore()
const { equipment, currentHole, waterCurrent, gameState } = storeToRefs(gameStore)

const sonarReading = ref(gameStore.getSonarReading())

watch(() => gameState.value, () => {
  if (gameState.value === 'fishing' || gameState.value === 'reeling') {
    sonarReading.value = gameStore.getSonarReading()
  }
}, { immediate: true })

const hasSonar = computed(() => equipment.value.sonar !== null)

const sonarData = computed(() => {
  if (!sonarReading.value || !hasSonar.value) return null
  return sonarReading.value
})

const depthMarkers = computed(() => {
  if (!currentHole.value) return []
  const depth = currentHole.value.depth
  const markers = []
  for (let i = 0; i <= depth; i += Math.ceil(depth / 5)) {
    markers.push(i)
  }
  return markers
})

const getFishIconSize = (size: string): number => {
  const sizes: Record<string, number> = {
    tiny: 12,
    small: 16,
    medium: 20,
    large: 24,
    huge: 28,
    monster: 32
  }
  return sizes[size] || 16
}

const getRarityColor = (rarity: string): string => {
  const colors: Record<string, string> = {
    common: '#6b7280',
    uncommon: '#22c55e',
    rare: '#3b82f6',
    epic: '#a855f7',
    legendary: '#eab308',
    mythic: '#ef4444'
  }
  return colors[rarity] || colors.common
}
</script>

<template>
  <div v-if="hasSonar && gameState !== 'menu' && gameState !== 'map_select'" class="sonar-display">
    <div class="sonar-header">
      <Radio :size="18" class="sonar-icon" />
      <span class="sonar-title">鱼探仪</span>
      <span class="sonar-model">{{ equipment.sonar?.name }}</span>
    </div>

    <div class="sonar-screen">
      <div class="water-column">
        <div class="depth-markers">
          <div v-for="depth in depthMarkers" :key="depth" class="depth-marker">
            {{ depth }}m
          </div>
        </div>

        <div class="water-content">
          <div class="current-indicator" :style="{ opacity: 0.3 + waterCurrent.strength * 0.7 }">
            <Waves :size="16" class="current-icon" />
            <span class="current-speed">{{ waterCurrent.speed.toFixed(2) }} m/s</span>
          </div>

          <div v-if="sonarData?.fish && sonarData.fish.length > 0" class="fish-targets">
            <div
              v-for="(fish, index) in sonarData.fish"
              :key="index"
              class="fish-target"
              :style="{
                bottom: `${(fish.depth / (currentHole?.depth || 10)) * 100}%`,
                left: `${30 + (index * 20) % 40}%`
              }"
            >
              <Fish
                :size="getFishIconSize(fish.size)"
                :style="{ color: getRarityColor(fish.rarity) }"
                class="fish-icon"
              />
              <span class="fish-depth">{{ fish.depth.toFixed(1) }}m</span>
            </div>
          </div>

          <div v-else-if="sonarData" class="no-fish">
            <span class="no-fish-text">暂无鱼群信号</span>
          </div>

          <div class="surface-line" />
          <div class="bottom-line" />
        </div>
      </div>

      <div v-if="sonarData" class="sonar-info">
        <div class="info-row">
          <span class="info-label">水深</span>
          <span class="info-value">{{ currentHole?.depth || '-' }} m</span>
        </div>
        <div class="info-row">
          <span class="info-label">水温</span>
          <span class="info-value">{{ sonarData.waterTemp.toFixed(1) }}°C</span>
        </div>
        <div class="info-row">
          <span class="info-label">鱼群</span>
          <span class="info-value">{{ sonarData.fish?.length || 0 }} 个目标</span>
        </div>
      </div>
    </div>

    <div class="sonar-footer">
      <div class="legend">
        <div class="legend-item">
          <span class="legend-dot" style="background: #6b7280" />
          <span>普通</span>
        </div>
        <div class="legend-item">
          <span class="legend-dot" style="background: #22c55e" />
          <span>稀有</span>
        </div>
        <div class="legend-item">
          <span class="legend-dot" style="background: #3b82f6" />
          <span>珍稀</span>
        </div>
        <div class="legend-item">
          <span class="legend-dot" style="background: #a855f7" />
          <span>史诗</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sonar-display {
  background: linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  border: 2px solid #334155;
}

.sonar-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid #334155;
}

.sonar-icon {
  color: #22d3ee;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.sonar-title {
  color: #22d3ee;
  font-weight: 600;
  font-size: 14px;
}

.sonar-model {
  margin-left: auto;
  color: #94a3b8;
  font-size: 12px;
}

.sonar-screen {
  padding: 16px;
}

.water-column {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.depth-markers {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 40px;
  padding: 8px 0;
}

.depth-marker {
  color: #64748b;
  font-size: 10px;
  font-family: monospace;
  text-align: right;
}

.water-content {
  flex: 1;
  height: 150px;
  background: linear-gradient(180deg, #1e40af20 0%, #0c4a6e60 100%);
  border-radius: 8px;
  position: relative;
  overflow: hidden;
  border: 1px solid #334155;
}

.water-content::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 14px,
    rgba(34, 211, 238, 0.03) 14px,
    rgba(34, 211, 238, 0.03) 15px
  );
  pointer-events: none;
}

.surface-line {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #22d3ee, transparent);
}

.bottom-line {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, #78716c, transparent);
}

.current-indicator {
  position: absolute;
  top: 8px;
  right: 8px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: rgba(34, 211, 238, 0.2);
  border-radius: 12px;
  transition: opacity 0.3s ease;
}

.current-icon {
  color: #22d3ee;
  size: 14px;
}

.current-speed {
  color: #22d3ee;
  font-size: 10px;
  font-family: monospace;
}

.fish-targets {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.fish-target {
  position: absolute;
  transform: translate(-50%, 50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: swim 3s ease-in-out infinite;
}

@keyframes swim {
  0%, 100% { transform: translate(-50%, 50%) translateX(0); }
  50% { transform: translate(-50%, 50%) translateX(10px); }
}

.fish-icon {
  filter: drop-shadow(0 0 8px currentColor);
}

.fish-depth {
  color: #94a3b8;
  font-size: 9px;
  font-family: monospace;
  margin-top: 2px;
}

.no-fish {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.no-fish-text {
  color: #475569;
  font-size: 12px;
}

.sonar-info {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding: 12px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
}

.info-row {
  text-align: center;
}

.info-label {
  display: block;
  color: #64748b;
  font-size: 10px;
  margin-bottom: 2px;
}

.info-value {
  display: block;
  color: #e2e8f0;
  font-size: 14px;
  font-weight: 600;
  font-family: monospace;
}

.sonar-footer {
  padding: 8px 16px;
  background: rgba(0, 0, 0, 0.3);
  border-top: 1px solid #334155;
}

.legend {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  color: #94a3b8;
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
</style>
