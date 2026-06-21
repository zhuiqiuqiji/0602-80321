<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import { X, Trophy, Weight, Star } from 'lucide-vue-next'
import { RARITY_COLORS, RARITY_NAMES } from '@/data/fish'

const gameStore = useGameStore()
const { lastCaughtFish, comboCount } = storeToRefs(gameStore)

const fish = computed(() => lastCaughtFish.value)

const rarityColor = computed(() => {
  if (!fish.value) return '#888'
  return RARITY_COLORS[fish.value.rarity] || '#888'
})

const rarityName = computed(() => {
  if (!fish.value) return ''
  return RARITY_NAMES[fish.value.rarity] || ''
})

const starCount = computed(() => {
  if (!fish.value) return 0
  const rarityStars: Record<string, number> = {
    common: 1,
    uncommon: 2,
    rare: 3,
    legendary: 5
  }
  return rarityStars[fish.value.rarity] || 1
})

const closeResult = () => {
  gameStore.closeResult()
}
</script>

<template>
  <div class="result-modal" @click.self="closeResult">
    <div class="result-content">
      <button class="close-btn" @click="closeResult">
        <X :size="20" />
      </button>

      <div v-if="fish" class="fish-result">
        <div class="result-header">
          <span class="rarity-badge" :style="{ background: rarityColor }">
            {{ rarityName }}
          </span>
          <h2 class="fish-name">{{ fish.name }}</h2>
        </div>

        <div class="fish-visual">
          <div class="fish-body" :style="{ '--fish-color': fish.color, '--belly-color': fish.bellyColor }">
            <span class="fish-emoji">🐟</span>
          </div>
        </div>

        <div class="stars">
          <Star
            v-for="i in starCount"
            :key="i"
            :size="28"
            :fill="'#ffd700'"
            :stroke="'#ffd700'"
            class="star"
          />
        </div>

        <div class="stats">
          <div class="stat-item">
            <Weight :size="20" />
            <div class="stat-info">
              <span class="stat-label">重量</span>
              <span class="stat-value">{{ fish.weight.toFixed(2) }} kg</span>
            </div>
          </div>

          <div class="stat-item">
            <Trophy :size="20" />
            <div class="stat-info">
              <span class="stat-label">得分</span>
              <span class="stat-value score">+{{ fish.score }}</span>
            </div>
          </div>
        </div>

        <div v-if="comboCount > 1" class="combo-bonus">
          🔥 连击 x{{ comboCount }} 奖励！
        </div>

        <p class="fish-desc">{{ fish.description }}</p>

        <button class="continue-btn" @click="closeResult">
          继续钓鱼
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.result-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  backdrop-filter: blur(8px);
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.result-content {
  position: relative;
  background: linear-gradient(145deg, #ffffff, #f0f0f0);
  border-radius: 24px;
  padding: 30px;
  width: 90%;
  max-width: 360px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: scaleIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border: none;
  background: #f0f0f0;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #888;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: #e0e0e0;
  color: #555;
}

.result-header {
  margin-bottom: 20px;
}

.rarity-badge {
  display: inline-block;
  padding: 6px 16px;
  color: white;
  font-size: 12px;
  font-weight: 600;
  border-radius: 20px;
  margin-bottom: 10px;
}

.fish-name {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.fish-visual {
  margin: 20px 0;
  padding: 30px;
  background: linear-gradient(145deg, #e8f4f8, #d4e8f0);
  border-radius: 20px;
}

.fish-body {
  font-size: 80px;
  animation: wiggle 1s ease-in-out infinite;
}

@keyframes wiggle {
  0%, 100% { transform: rotate(-5deg) scale(1); }
  50% { transform: rotate(5deg) scale(1.05); }
}

.stars {
  display: flex;
  justify-content: center;
  gap: 4px;
  margin-bottom: 20px;
}

.star {
  animation: starPop 0.5s ease backwards;
}

.star:nth-child(1) { animation-delay: 0.1s; }
.star:nth-child(2) { animation-delay: 0.2s; }
.star:nth-child(3) { animation-delay: 0.3s; }
.star:nth-child(4) { animation-delay: 0.4s; }
.star:nth-child(5) { animation-delay: 0.5s; }

@keyframes starPop {
  0% {
    transform: scale(0) rotate(-180deg);
    opacity: 0;
  }
  100% {
    transform: scale(1) rotate(0);
    opacity: 1;
  }
}

.stats {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 12px;
  color: #666;
}

.stat-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-label {
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.stat-value {
  font-size: 18px;
  font-weight: 700;
  color: #333;
}

.stat-value.score {
  color: #f59e0b;
}

.combo-bonus {
  padding: 10px;
  background: linear-gradient(135deg, #ff9a3c, #ff6b35);
  color: white;
  border-radius: 10px;
  font-weight: 600;
  margin-bottom: 16px;
  animation: pulse 1s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.fish-desc {
  font-size: 13px;
  color: #888;
  line-height: 1.6;
  margin: 0 0 20px 0;
}

.continue-btn {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.continue-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}
</style>
