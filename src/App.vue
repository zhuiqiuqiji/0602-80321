<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import StartScreen from '@/components/StartScreen.vue'
import GameCanvas from '@/components/GameCanvas.vue'
import HUD from '@/components/HUD.vue'
import BaitPanel from '@/components/BaitPanel.vue'
import FishingPanel from '@/components/FishingPanel.vue'
import ResultModal from '@/components/ResultModal.vue'
import GameOverModal from '@/components/GameOverModal.vue'

const gameStore = useGameStore()
const { gameState, lastCaughtFish } = storeToRefs(gameStore)

const isMenu = computed(() => gameState.value === 'menu')
const isPlaying = computed(() => 
  ['playing', 'drilling', 'fishing', 'reeling', 'result'].includes(gameState.value)
)
const showResult = computed(() => gameState.value === 'result')
const showGameOver = computed(() => gameState.value === 'game_over')
const showFishingPanel = computed(() => 
  gameState.value === 'fishing' || gameState.value === 'reeling'
)
</script>

<template>
  <div class="app-container">
    <StartScreen v-if="isMenu" />

    <div v-else-if="isPlaying" class="game-container">
      <div class="game-wrapper">
        <div class="top-bar">
          <HUD />
        </div>

        <div class="game-main">
          <div class="left-panel">
            <BaitPanel />
          </div>

          <div class="canvas-wrapper">
            <GameCanvas />
            
            <div v-if="gameState === 'drilling'" class="drilling-overlay">
              <div class="drilling-text">🔨 凿冰中...</div>
            </div>

            <div v-if="gameState === 'playing'" class="game-hint">
              点击冰面凿洞 · WASD移动 · 靠近篝火取暖
            </div>
          </div>

          <div class="right-panel">
            <FishingPanel v-if="showFishingPanel" />
            
            <div v-else class="info-panel">
              <h3>🎣 冰钓模拟</h3>
              <p class="tip">在冰面上点击凿洞</p>
              <p class="tip">选择鱼饵后点击冰洞开始钓鱼</p>
              <div class="stats">
                <div class="stat">
                  <span class="stat-label">已钓</span>
                  <span class="stat-value">{{ gameStore.caughtFish.length }} 条</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ResultModal v-if="showResult" />
      <GameOverModal v-if="showGameOver" />
    </div>
  </div>
</template>

<style scoped>
.app-container {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.game-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
}

.game-wrapper {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 1200px;
  width: 100%;
}

.top-bar {
  display: flex;
  justify-content: center;
}

.game-main {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.left-panel {
  flex-shrink: 0;
}

.canvas-wrapper {
  flex: 1;
  position: relative;
  display: flex;
  justify-content: center;
}

.drilling-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 20px 40px;
  border-radius: 16px;
  font-size: 24px;
  font-weight: 600;
  z-index: 10;
  animation: pulse 0.5s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); }
  50% { transform: translate(-50%, -50%) scale(1.05); }
}

.game-hint {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 13px;
  backdrop-filter: blur(10px);
}

.right-panel {
  flex-shrink: 0;
  min-width: 280px;
}

.info-panel {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.info-panel h3 {
  margin: 0 0 16px 0;
  color: #333;
  font-size: 18px;
  text-align: center;
}

.tip {
  font-size: 13px;
  color: #888;
  margin: 8px 0;
  padding-left: 12px;
  border-left: 3px solid #e0e0e0;
}

.stats {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}

.stat {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-label {
  font-size: 13px;
  color: #888;
}

.stat-value {
  font-size: 16px;
  font-weight: 600;
  color: #667eea;
}

@media (max-width: 1024px) {
  .game-main {
    flex-direction: column;
  }
  
  .left-panel,
  .right-panel {
    width: 100%;
  }
}
</style>
