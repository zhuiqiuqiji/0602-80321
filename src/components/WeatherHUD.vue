<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import { Sun, Cloud, CloudSnow, Wind, Snowflake, Thermometer } from 'lucide-vue-next'

const gameStore = useGameStore()
const { weather, ice, currentMap } = storeToRefs(gameStore)

const weatherInfo = computed(() => {
  const w = weather.value.current
  const infos: Record<string, { icon: any; text: string; color: string }> = {
    sunny: { icon: Sun, text: '晴天', color: '#fbbf24' },
    cloudy: { icon: Cloud, text: '多云', color: '#94a3b8' },
    snowy: { icon: CloudSnow, text: '小雪', color: '#60a5fa' },
    windy: { icon: Wind, text: '大风', color: '#a78bfa' },
    blizzard: { icon: Snowflake, text: '暴雪', color: '#3b82f6' }
  }
  return infos[w] || infos.cloudy
})

const weatherEffect = computed(() => {
  const effects: Record<string, { coldness: string; bite: string }> = {
    sunny: { coldness: '+0%', bite: '+20%' },
    cloudy: { coldness: '+0%', bite: '+0%' },
    snowy: { coldness: '+20%', bite: '+10%' },
    windy: { coldness: '+30%', bite: '-10%' },
    blizzard: { coldness: '+50%', bite: '-30%' }
  }
  return effects[weather.value.current] || effects.cloudy
})
</script>

<template>
  <div class="weather-hud">
    <div class="weather-main">
      <component :is="weatherInfo.icon" :size="24" :style="{ color: weatherInfo.color }" class="weather-icon" />
      <div class="weather-info">
        <div class="weather-text" :style="{ color: weatherInfo.color }">{{ weatherInfo.text }}</div>
        <div class="weather-intensity">强度: {{ (weather.intensity * 100).toFixed(0) }}%</div>
      </div>
    </div>

    <div class="weather-stats">
      <div class="stat">
        <Thermometer :size="14" />
        <span class="stat-label">冰层</span>
        <span class="stat-value">{{ ice.thickness.toFixed(1) }}cm</span>
      </div>
      <div class="stat">
        <Snowflake :size="14" />
        <span class="stat-label">气温</span>
        <span class="stat-value">{{ ice.temperature.toFixed(0) }}°C</span>
      </div>
    </div>

    <div class="weather-effects">
      <div class="effect" :class="{ positive: weatherEffect.coldness.includes('-'), negative: weatherEffect.coldness.includes('+') && !weatherEffect.coldness.includes('+0') }">
        <span>寒冷 {{ weatherEffect.coldness }}</span>
      </div>
      <div class="effect" :class="{ positive: weatherEffect.bite.includes('+') && !weatherEffect.bite.includes('+0'), negative: weatherEffect.bite.includes('-') }">
        <span>咬钩 {{ weatherEffect.bite }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.weather-hud {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 14px;
  padding: 14px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  min-width: 200px;
}

.weather-main {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #eee;
}

.weather-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
  border-radius: 12px;
}

.weather-info {
  flex: 1;
}

.weather-text {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 2px;
}

.weather-intensity {
  font-size: 12px;
  color: #888;
}

.weather-stats {
  display: flex;
  gap: 12px;
  margin-bottom: 10px;
}

.stat {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #666;
  flex: 1;
  background: #f8fafc;
  padding: 6px 10px;
  border-radius: 8px;
}

.stat-label {
  color: #888;
}

.stat-value {
  font-weight: 600;
  color: #333;
  margin-left: auto;
}

.weather-effects {
  display: flex;
  gap: 8px;
}

.effect {
  flex: 1;
  text-align: center;
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 500;
  background: #f8fafc;
  color: #666;
}

.effect.positive {
  background: #dcfce7;
  color: #16a34a;
}

.effect.negative {
  background: #fee2e2;
  color: #dc2626;
}
</style>
