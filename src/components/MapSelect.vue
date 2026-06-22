<script setup lang="ts">
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import { MapPin, Lock, Thermometer, Waves, Fish, ChevronLeft } from 'lucide-vue-next'

const gameStore = useGameStore()
const { availableMaps, currentMapId, player } = storeToRefs(gameStore)

const selectMap = (mapId: string) => {
  gameStore.startGame(mapId)
}

const goBack = () => {
  gameStore.gameState = 'menu'
}

const getDifficultyStars = (difficulty: number) => {
  return '⭐'.repeat(difficulty)
}
</script>

<template>
  <div class="map-select">
    <div class="snow-bg"></div>
    
    <div class="content">
      <div class="header">
        <button class="back-btn" @click="goBack">
          <ChevronLeft :size="24" />
          <span>返回</span>
        </button>
        <h1 class="title">选择地图</h1>
        <div class="player-info">
          <span class="level">Lv.{{ player.level }}</span>
          <span class="money">💰 {{ player.money }}</span>
        </div>
      </div>

      <div class="maps-grid">
        <div
          v-for="map in availableMaps"
          :key="map.id"
          class="map-card"
          :class="{ active: currentMapId === map.id, locked: map.unlockLevel > player.level }"
          @click="map.unlockLevel <= player.level && selectMap(map.id)"
        >
          <div class="map-preview" :style="{ background: map.previewColor }">
            <MapPin :size="40" class="map-icon" />
            <div v-if="map.unlockLevel > player.level" class="lock-overlay">
              <Lock :size="32" />
              <span>需要 Lv.{{ map.unlockLevel }}</span>
            </div>
          </div>
          
          <div class="map-info">
            <div class="map-header">
              <h3 class="map-name">{{ map.name }}</h3>
              <span class="difficulty">{{ getDifficultyStars(map.difficulty) }}</span>
            </div>
            
            <p class="map-description">{{ map.description }}</p>
            
            <div class="map-stats">
              <div class="stat">
                <Thermometer :size="16" />
                <span>冰层 {{ map.iceThickness }}cm</span>
              </div>
              <div class="stat">
                <Waves :size="16" />
                <span>水深 {{ map.minDepth }}-{{ map.maxDepth }}m</span>
              </div>
              <div class="stat">
                <Fish :size="16" />
                <span>{{ map.fishTypes.length }} 种鱼</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.map-select {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 20px;
  box-sizing: border-box;
}

.snow-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(2px 2px at 20px 30px, white, transparent),
    radial-gradient(2px 2px at 40px 70px, rgba(255,255,255,0.8), transparent),
    radial-gradient(1px 1px at 90px 40px, white, transparent);
  background-size: 350px 200px;
  animation: snow 20s linear infinite;
  opacity: 0.4;
  pointer-events: none;
}

@keyframes snow {
  from { background-position: 0 0; }
  to { background-position: 0 200px; }
}

.content {
  position: relative;
  z-index: 10;
  max-width: 1200px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 30px;
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateX(-3px);
}

.title {
  color: white;
  font-size: 36px;
  font-weight: 800;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  margin: 0;
}

.player-info {
  display: flex;
  gap: 12px;
}

.level, .money {
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  color: white;
  font-weight: 600;
  font-size: 14px;
}

.maps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.map-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.map-card:hover:not(.locked) {
  transform: translateY(-8px);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2);
}

.map-card.active {
  box-shadow: 0 0 0 4px #43e97b, 0 16px 48px rgba(67, 233, 123, 0.3);
}

.map-card.locked {
  opacity: 0.6;
  cursor: not-allowed;
}

.map-preview {
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.map-icon {
  color: rgba(255, 255, 255, 0.9);
}

.lock-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  gap: 8px;
  font-weight: 600;
}

.map-info {
  padding: 20px;
}

.map-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.map-name {
  font-size: 20px;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.difficulty {
  font-size: 14px;
}

.map-description {
  color: #888;
  font-size: 13px;
  margin: 0 0 16px 0;
  line-height: 1.5;
}

.map-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.stat {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #666;
  background: #f5f5f5;
  padding: 6px 12px;
  border-radius: 15px;
}
</style>
