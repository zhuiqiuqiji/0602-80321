<script setup lang="ts">
import { ref, computed } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import StartScreen from '@/components/StartScreen.vue'
import GameCanvas from '@/components/GameCanvas.vue'
import HUD from '@/components/HUD.vue'
import BaitPanel from '@/components/BaitPanel.vue'
import FishingPanel from '@/components/FishingPanel.vue'
import ResultModal from '@/components/ResultModal.vue'
import GameOverModal from '@/components/GameOverModal.vue'
import MapSelect from '@/components/MapSelect.vue'
import ShopPanel from '@/components/ShopPanel.vue'
import TournamentPanel from '@/components/TournamentPanel.vue'
import SonarDisplay from '@/components/SonarDisplay.vue'
import WeatherHUD from '@/components/WeatherHUD.vue'
import { ShoppingCart, Trophy, MapPin, User } from 'lucide-vue-next'

const gameStore = useGameStore()
const { gameState, lastCaughtFish, player } = storeToRefs(gameStore)

const showShop = ref(false)
const showTournament = ref(false)

const isMenu = computed(() => gameState.value === 'menu')
const isMapSelect = computed(() => gameState.value === 'map_select')
const isPlaying = computed(() => 
  ['playing', 'drilling', 'fishing', 'reeling', 'result'].includes(gameState.value)
)
const showResult = computed(() => gameState.value === 'result')
const showGameOver = computed(() => gameState.value === 'game_over')
const showFishingPanel = computed(() => 
  gameState.value === 'fishing' || gameState.value === 'reeling'
)

const openMapSelect = () => {
  gameStore.gameState = 'map_select'
}

const openShop = () => {
  showShop.value = true
}

const openTournament = () => {
  showTournament.value = true
}

const formatExperience = computed(() => {
  const current = player.value.experience
  const needed = player.value.level * 100
  return `${current}/${needed}`
})

const experiencePercent = computed(() => {
  const current = player.value.experience
  const needed = player.value.level * 100
  return Math.min(100, (current / needed) * 100)
})
</script>

<template>
  <div class="app-container">
    <StartScreen v-if="isMenu" @map-select="openMapSelect" />
    
    <MapSelect v-else-if="isMapSelect" />

    <div v-else-if="isPlaying" class="game-container">
      <div class="game-wrapper">
        <div class="top-bar">
          <HUD />
          
          <div class="player-stats">
            <div class="stat-item level-stat">
              <User :size="16" />
              <span class="level-text">Lv.{{ player.level }}</span>
              <div class="exp-bar">
                <div class="exp-fill" :style="{ width: `${experiencePercent}%` }" />
              </div>
              <span class="exp-text">{{ formatExperience }}</span>
            </div>
            <div class="stat-item money-stat">
              <span class="money-text">💰 {{ player.money.toLocaleString() }}</span>
            </div>
          </div>
          
          <div class="top-actions">
            <button class="action-btn map-btn" @click="openMapSelect">
              <MapPin :size="18" />
              <span>地图</span>
            </button>
            <button class="action-btn shop-btn" @click="openShop">
              <ShoppingCart :size="18" />
              <span>商店</span>
            </button>
            <button class="action-btn tournament-btn" @click="openTournament">
              <Trophy :size="18" />
              <span>比赛</span>
            </button>
          </div>
        </div>

        <div class="game-main">
          <div class="left-panel">
            <BaitPanel />
            <WeatherHUD class="weather-hud" />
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
            
            <SonarDisplay v-if="!showFishingPanel" class="sonar-panel" />
            
            <div v-if="!showFishingPanel" class="info-panel">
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

    <ShopPanel v-if="showShop" @close="showShop = false" />
    <TournamentPanel v-if="showTournament" @close="showTournament = false" />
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
  max-width: 1400px;
  width: 100%;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.player-stats {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.level-stat {
  gap: 10px;
}

.level-text {
  font-weight: 700;
  color: #667eea;
  font-size: 14px;
}

.exp-bar {
  width: 80px;
  height: 6px;
  background: #e0e0e0;
  border-radius: 3px;
  overflow: hidden;
}

.exp-fill {
  height: 100%;
  background: linear-gradient(90deg, #43e97b, #38f9d7);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.exp-text {
  font-size: 11px;
  color: #888;
}

.money-stat {
  background: linear-gradient(135deg, #fef3c7, #fde68a);
}

.money-text {
  font-weight: 700;
  color: #d97706;
  font-size: 16px;
}

.top-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  border: none;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  color: white;
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.map-btn {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
}

.shop-btn {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.tournament-btn {
  background: linear-gradient(135deg, #f093fb, #f5576c);
}

.game-main {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.left-panel {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 220px;
}

.weather-hud {
  width: 100%;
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
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sonar-panel {
  width: 100%;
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

@media (max-width: 1200px) {
  .game-main {
    flex-direction: column;
    align-items: center;
  }
  
  .left-panel,
  .right-panel {
    width: 100%;
    max-width: 600px;
  }
  
  .left-panel {
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .weather-hud {
    flex: 1;
    min-width: 200px;
  }
}

@media (max-width: 768px) {
  .top-bar {
    flex-direction: column;
    align-items: stretch;
  }
  
  .player-stats,
  .top-actions {
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .action-btn span {
    display: none;
  }
  
  .action-btn {
    padding: 10px 12px;
  }
}
</style>
