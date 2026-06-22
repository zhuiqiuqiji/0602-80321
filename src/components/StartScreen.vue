<script setup lang="ts">
import { ref } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import { Play, Trophy, Info, MapPin, ShoppingCart, Trophy as TrophyIcon } from 'lucide-vue-next'

const emit = defineEmits<{
  mapSelect: []
}>()

const gameStore = useGameStore()
const { highScore, player } = storeToRefs(gameStore)

const showTutorial = ref(false)

const startGame = () => {
  gameStore.startGame()
}

const openMapSelect = () => {
  emit('mapSelect')
}
</script>

<template>
  <div class="start-screen">
    <div class="snow-bg"></div>
    
    <div class="content">
      <div class="logo-section">
        <div class="fish-icon">🎣</div>
        <h1 class="game-title">冰钓模拟</h1>
        <p class="game-subtitle">Ice Fishing Simulator</p>
      </div>

      <div class="player-info-bar" v-if="player.level > 1 || player.money > 0">
        <div class="info-item">
          <span class="info-label">等级</span>
          <span class="info-value">Lv.{{ player.level }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">金币</span>
          <span class="info-value">💰 {{ player.money.toLocaleString() }}</span>
        </div>
      </div>

      <div class="high-score" v-if="highScore > 0">
        <Trophy :size="20" />
        <span>最高分: {{ highScore.toLocaleString() }}</span>
      </div>

      <div class="menu-buttons">
        <button class="menu-btn start-btn" @click="startGame">
          <Play :size="24" />
          <span>快速开始</span>
        </button>

        <button class="menu-btn map-btn" @click="openMapSelect">
          <MapPin :size="20" />
          <span>选择地图</span>
        </button>

        <button class="menu-btn tutorial-btn" @click="showTutorial = true">
          <Info :size="20" />
          <span>游戏说明</span>
        </button>
      </div>

      <div class="decorations">
        <span class="snowflake">❄️</span>
        <span class="snowflake snowflake-2">❄️</span>
        <span class="snowflake snowflake-3">❄️</span>
      </div>
    </div>

    <div class="tutorial-modal" v-if="showTutorial" @click.self="showTutorial = false">
      <div class="tutorial-content">
        <h2>🎮 游戏说明</h2>
        
        <div class="tutorial-section">
          <h3>🎯 游戏目标</h3>
          <p>在寒冷的冰湖上钓鱼，获得尽可能高的分数，同时注意保暖防止冻伤！</p>
        </div>

        <div class="tutorial-section">
          <h3>🕹️ 操作方式</h3>
          <ul>
            <li><strong>WASD / 方向键</strong> - 移动角色</li>
            <li><strong>鼠标点击冰面</strong> - 凿冰洞</li>
            <li><strong>点击冰洞</strong> - 开始钓鱼（需先选鱼饵）</li>
            <li><strong>空格键 / 点击收线</strong> - 收线搏斗时收线</li>
          </ul>
        </div>

        <div class="tutorial-section">
          <h3>🐟 钓鱼技巧</h3>
          <ul>
            <li>不同鱼饵吸引不同种类的鱼</li>
            <li>鱼上钩后要控制好鱼线张力</li>
            <li>张力太低鱼会逃走，太高鱼线会断</li>
            <li>连续钓上鱼可以获得连击奖励</li>
          </ul>
        </div>

        <div class="tutorial-section">
          <h3>❄️ 保暖提示</h3>
          <ul>
            <li>体温会随时间下降</li>
            <li>靠近篝火或帐篷可以取暖</li>
            <li>体温过低会减慢移动速度</li>
            <li>体温降到100%游戏结束</li>
          </ul>
        </div>

        <button class="close-btn" @click="showTutorial = false">
          知道了
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.start-screen {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  overflow: hidden;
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
    radial-gradient(1px 1px at 90px 40px, white, transparent),
    radial-gradient(2px 2px at 160px 120px, rgba(255,255,255,0.9), transparent),
    radial-gradient(1px 1px at 230px 80px, white, transparent),
    radial-gradient(2px 2px at 300px 150px, rgba(255,255,255,0.7), transparent);
  background-size: 350px 200px;
  animation: snow 20s linear infinite;
  opacity: 0.6;
}

@keyframes snow {
  from { background-position: 0 0; }
  to { background-position: 0 200px; }
}

.content {
  position: relative;
  z-index: 10;
  text-align: center;
  padding: 40px;
}

.logo-section {
  margin-bottom: 30px;
}

.fish-icon {
  font-size: 80px;
  margin-bottom: 10px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(-5deg); }
  50% { transform: translateY(-15px) rotate(5deg); }
}

.game-title {
  font-size: 56px;
  font-weight: 800;
  color: white;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  margin: 0;
  letter-spacing: 4px;
}

.game-subtitle {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 8px;
  letter-spacing: 2px;
}

.high-score {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 24px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 30px;
  color: #ffd700;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 30px;
}

.menu-buttons {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
}

.menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px 48px;
  border: none;
  border-radius: 50px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 240px;
}

.start-btn {
  background: linear-gradient(135deg, #43e97b, #38f9d7);
  color: #fff;
  box-shadow: 0 8px 25px rgba(67, 233, 123, 0.4);
}

.start-btn:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 12px 35px rgba(67, 233, 123, 0.5);
}

.player-info-bar {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-bottom: 20px;
}

.info-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 24px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.info-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 4px;
}

.info-value {
  font-size: 20px;
  font-weight: 700;
  color: white;
}

.map-btn {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  color: white;
  box-shadow: 0 8px 25px rgba(79, 172, 254, 0.4);
}

.map-btn:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 12px 35px rgba(79, 172, 254, 0.5);
}

.tutorial-btn {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.tutorial-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.decorations {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.snowflake {
  position: absolute;
  font-size: 30px;
  opacity: 0.6;
  animation: fall 10s linear infinite;
}

.snowflake-2 {
  left: 80%;
  animation-delay: -3s;
  animation-duration: 12s;
}

.snowflake-3 {
  left: 20%;
  animation-delay: -7s;
  animation-duration: 15s;
}

@keyframes fall {
  from {
    transform: translateY(-50px) rotate(0deg);
  }
  to {
    transform: translateY(100vh) rotate(360deg);
  }
}

.tutorial-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  backdrop-filter: blur(5px);
}

.tutorial-content {
  background: white;
  border-radius: 20px;
  padding: 30px;
  max-width: 480px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.tutorial-content h2 {
  text-align: center;
  color: #333;
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 24px;
}

.tutorial-section {
  margin-bottom: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 12px;
}

.tutorial-section h3 {
  color: #667eea;
  margin-top: 0;
  margin-bottom: 10px;
  font-size: 16px;
}

.tutorial-section p,
.tutorial-section li {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
}

.tutorial-section ul {
  margin: 0;
  padding-left: 20px;
}

.tutorial-section li {
  margin-bottom: 6px;
}

.close-btn {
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
  margin-top: 10px;
}

.close-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}
</style>
