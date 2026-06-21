<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import { RotateCcw, Home, Trophy, Fish, Thermometer } from 'lucide-vue-next'

const gameStore = useGameStore()
const { player, caughtFish, highScore } = storeToRefs(gameStore)

const isNewHighScore = computed(() => player.value.score >= highScore.value && player.value.score > 0)

const fishCount = computed(() => caughtFish.value.length)

const totalWeight = computed(() => {
  return caughtFish.value.reduce((sum, fish) => sum + fish.weight, 0)
})

const restart = () => {
  gameStore.restartGame()
}

const backToMenu = () => {
  gameStore.backToMenu()
}
</script>

<template>
  <div class="game-over-modal">
    <div class="modal-content">
      <div class="icon-wrapper">
        <Thermometer :size="48" />
      </div>
      <h1 class="title">体温耗尽！</h1>
      <p class="subtitle">你在冰湖上冻僵了...</p>

      <div v-if="isNewHighScore" class="new-record">
        🏆 新纪录！
      </div>

      <div class="score-section">
        <div class="final-score">
          <Trophy :size="24" />
          <span>{{ player.score.toLocaleString() }}</span>
        </div>
        <div class="score-label">最终得分</div>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <Fish :size="24" />
          <div class="stat-number">{{ fishCount }}</div>
          <div class="stat-name">钓到鱼数</div>
        </div>
        <div class="stat-card">
          <div class="weight-icon">⚖️</div>
          <div class="stat-number">{{ totalWeight.toFixed(1) }}</div>
          <div class="stat-name">总重量(kg)</div>
        </div>
      </div>

      <div class="caught-fish" v-if="caughtFish.length > 0">
        <div class="section-title">渔获清单</div>
        <div class="fish-list">
          <div
            v-for="(fish, index) in caughtFish.slice(0, 6)"
            :key="index"
            class="fish-item"
          >
            <span class="fish-emoji">🐟</span>
            <span class="fish-name">{{ fish.name }}</span>
            <span class="fish-weight">{{ fish.weight.toFixed(2) }}kg</span>
          </div>
          <div v-if="caughtFish.length > 6" class="more-fish">
            还有 {{ caughtFish.length - 6 }} 条...
          </div>
        </div>
      </div>

      <div class="buttons">
        <button class="btn restart-btn" @click="restart">
          <RotateCcw :size="20" />
          再来一局
        </button>
        <button class="btn menu-btn" @click="backToMenu">
          <Home :size="20" />
          返回主菜单
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.game-over-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  backdrop-filter: blur(10px);
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.icon-wrapper {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-bottom: 20px;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.title {
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 10px 0;
  text-align: center;
}

.subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.7);
  margin: 0 0 30px 0;
  text-align: center;
}

.new-record {
  background: linear-gradient(135deg, #ffd700, #ffaa00);
  color: #8b4513;
  padding: 10px 24px;
  border-radius: 30px;
  font-weight: 700;
  font-size: 18px;
  margin-bottom: 24px;
  animation: bounce 0.6s ease infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.score-section {
  text-align: center;
  margin-bottom: 24px;
}

.final-score {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 48px;
  font-weight: 800;
  color: #ffd700;
}

.score-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 5px;
}

.stats-grid {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  flex: 1;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  color: #fff;
}

.stat-card svg,
.weight-icon {
  font-size: 24px;
  margin-bottom: 8px;
  color: #4facfe;
}

.stat-number {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 4px;
}

.stat-name {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

.caught-fish {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 24px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 12px;
}

.fish-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fish-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  font-size: 14px;
  color: #fff;
}

.fish-emoji {
  font-size: 20px;
}

.fish-name {
  flex: 1;
}

.fish-weight {
  color: #4facfe;
  font-weight: 600;
}

.more-fish {
  text-align: center;
  color: rgba(255, 255, 255, 0.5);
  font-size: 13px;
  padding: 8px;
}

.buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 24px;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.restart-btn {
  background: linear-gradient(135deg, #43e97b, #38f9d7);
  color: white;
}

.restart-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(67, 233, 123, 0.4);
}

.menu-btn {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.menu-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}
</style>
