<script setup lang="ts">
import { ref, computed } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import { Trophy, Clock, Target, Medal, X, ChevronLeft, Users, DollarSign } from 'lucide-vue-next'
import { TOURNAMENTS } from '@/data/tournaments'
import type { Tournament } from '@/types/game'

const emit = defineEmits<{
  close: []
}>()

const gameStore = useGameStore()
const { player, availableTournaments, activeTournament, tournamentScore, tournamentFishCount, tournamentWeight } = storeToRefs(gameStore)

const selectedTournament = ref<Tournament | null>(null)
const showLeaderboard = ref(false)

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

const formatTimeRemaining = computed(() => {
  if (!activeTournament.value) return '0:00'
  const remaining = Math.max(0, activeTournament.value.timeRemaining || 0)
  return formatDuration(Math.floor(remaining))
})

const startTournament = (tournament: Tournament) => {
  selectedTournament.value = tournament
}

const confirmStart = () => {
  if (selectedTournament.value) {
    gameStore.startTournament(selectedTournament.value.id)
    selectedTournament.value = null
  }
}

const cancelSelect = () => {
  selectedTournament.value = null
}

const getTargetFishNames = (tournament: Tournament): string => {
  return tournament.targetFish.join('、')
}

const getRankColor = (rank: number): string => {
  if (rank === 1) return 'text-yellow-500'
  if (rank === 2) return 'text-gray-400'
  if (rank === 3) return 'text-amber-600'
  return 'text-gray-600'
}

const getRankIcon = (rank: number): string => {
  if (rank === 1) return '🥇'
  if (rank === 2) return '🥈'
  if (rank === 3) return '🥉'
  return `#${rank}`
}
</script>

<template>
  <div class="tournament-overlay" @click.self="emit('close')">
    <div class="tournament-panel">
      <div class="tournament-header">
        <button v-if="selectedTournament && !activeTournament" class="back-btn" @click="cancelSelect">
          <ChevronLeft :size="20" />
          <span>返回</span>
        </button>
        <h2 class="tournament-title">
          <Trophy :size="24" />
          <span>{{ activeTournament ? '比赛进行中' : '钓鱼比赛' }}</span>
        </h2>
        <button class="close-btn" @click="emit('close')">
          <X :size="20" />
        </button>
      </div>

      <div v-if="activeTournament" class="active-tournament">
        <div class="tournament-info">
          <h3 class="tournament-name">{{ activeTournament.name }}</h3>
          <div class="tournament-timer">
            <Clock :size="20" />
            <span class="time-remaining">{{ formatTimeRemaining }}</span>
          </div>
        </div>

        <div class="tournament-stats">
          <div class="stat-card">
            <Target :size="24" class="stat-icon score" />
            <div class="stat-content">
              <div class="stat-label">当前得分</div>
              <div class="stat-value">{{ tournamentScore.toLocaleString() }}</div>
            </div>
          </div>
          
          <div class="stat-card">
            <Users :size="24" class="stat-icon count" />
            <div class="stat-content">
              <div class="stat-label">钓获数量</div>
              <div class="stat-value">{{ tournamentFishCount }} 条</div>
            </div>
          </div>
          
          <div class="stat-card">
            <Trophy :size="24" class="stat-icon weight" />
            <div class="stat-content">
              <div class="stat-label">总重量</div>
              <div class="stat-value">{{ tournamentWeight.toFixed(1) }} kg</div>
            </div>
          </div>
        </div>

        <div class="tournament-rules">
          <h4 class="rules-title">比赛规则</h4>
          <p class="rules-text">{{ activeTournament.description }}</p>
          <div class="rules-details">
            <div class="rule-item">
              <Target :size="16" />
              <span>目标鱼种: {{ getTargetFishNames(activeTournament) }}</span>
            </div>
            <div class="rule-item">
              <DollarSign :size="16" />
              <span>奖金池: 💰 {{ activeTournament.prizePool.toLocaleString() }}</span>
            </div>
          </div>
        </div>

        <button class="btn-leaderboard" @click="showLeaderboard = !showLeaderboard">
          <Medal :size="18" />
          <span>{{ showLeaderboard ? '隐藏排行榜' : '查看排行榜' }}</span>
        </button>

        <div v-if="showLeaderboard" class="leaderboard">
          <h4 class="leaderboard-title">实时排行</h4>
          <div class="leaderboard-list">
            <div
              v-for="(entry, index) in activeTournament.leaderboard?.slice(0, 10)"
              :key="index"
              class="leaderboard-item"
              :class="{ 'is-player': entry.isPlayer }"
            >
              <span class="rank" :class="getRankColor(index + 1)">{{ getRankIcon(index + 1) }}</span>
              <span class="player-name">{{ entry.playerName }}</span>
              <span class="player-score">{{ entry.score.toLocaleString() }}</span>
            </div>
          </div>
        </div>

        <button class="btn-end-tournament" @click="gameStore.endTournament()">
          结束比赛
        </button>
      </div>

      <div v-else-if="selectedTournament" class="tournament-detail">
        <div class="detail-header" :style="{ background: selectedTournament.color }">
          <Trophy :size="48" class="detail-icon" />
          <h3 class="detail-name">{{ selectedTournament.name }}</h3>
        </div>
        
        <div class="detail-content">
          <p class="detail-description">{{ selectedTournament.description }}</p>
          
          <div class="detail-stats">
            <div class="detail-stat">
              <Clock :size="20" />
              <span>比赛时长: {{ formatDuration(selectedTournament.duration) }}</span>
            </div>
            <div class="detail-stat">
              <Target :size="20" />
              <span>目标鱼种: {{ getTargetFishNames(selectedTournament) }}</span>
            </div>
            <div class="detail-stat">
              <DollarSign :size="20" />
              <span>奖金池: 💰 {{ selectedTournament.prizePool.toLocaleString() }}</span>
            </div>
            <div class="detail-stat">
              <Trophy :size="20" />
              <span>参赛人数: {{ selectedTournament.leaderboard?.length || 0 }} 人</span>
            </div>
          </div>

          <div class="prize-distribution">
            <h4 class="prize-title">奖金分配</h4>
            <div class="prize-list">
              <div class="prize-item">
                <span class="prize-rank">🥇 第1名</span>
                <span class="prize-amount">💰 {{ Math.floor(selectedTournament.prizePool * 0.5).toLocaleString() }}</span>
              </div>
              <div class="prize-item">
                <span class="prize-rank">🥈 第2名</span>
                <span class="prize-amount">💰 {{ Math.floor(selectedTournament.prizePool * 0.3).toLocaleString() }}</span>
              </div>
              <div class="prize-item">
                <span class="prize-rank">🥉 第3名</span>
                <span class="prize-amount">💰 {{ Math.floor(selectedTournament.prizePool * 0.2).toLocaleString() }}</span>
              </div>
            </div>
          </div>

          <button class="btn-start" @click="confirmStart">
            开始比赛
          </button>
        </div>
      </div>

      <div v-else class="tournament-list">
        <div
          v-for="tournament in availableTournaments"
          :key="tournament.id"
          class="tournament-card"
          @click="startTournament(tournament)"
        >
          <div class="card-header" :style="{ background: tournament.color }">
            <Trophy :size="32" />
          </div>
          <div class="card-body">
            <h3 class="card-title">{{ tournament.name }}</h3>
            <p class="card-desc">{{ tournament.description }}</p>
            <div class="card-meta">
              <span class="meta-item">
                <Clock :size="14" />
                {{ formatDuration(tournament.duration) }}
              </span>
              <span class="meta-item">
                <DollarSign :size="14" />
                💰 {{ tournament.prizePool.toLocaleString() }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tournament-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.tournament-panel {
  background: white;
  border-radius: 20px;
  width: 90%;
  max-width: 700px;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.tournament-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  background: linear-gradient(135deg, #f093fb, #f5576c);
  color: white;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 20px;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.tournament-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  flex: 1;
}

.close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 50%;
  color: white;
  cursor: pointer;
}

.active-tournament {
  padding: 24px;
  overflow-y: auto;
}

.tournament-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.tournament-name {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #333;
}

.tournament-timer {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #fef3c7;
  padding: 10px 20px;
  border-radius: 25px;
  color: #d97706;
}

.time-remaining {
  font-size: 24px;
  font-weight: 700;
  font-family: monospace;
}

.tournament-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 14px;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.stat-icon.score { background: linear-gradient(135deg, #f093fb, #f5576c); }
.stat-icon.count { background: linear-gradient(135deg, #4facfe, #00f2fe); }
.stat-icon.weight { background: linear-gradient(135deg, #43e97b, #38f9d7); }

.stat-label {
  font-size: 12px;
  color: #888;
}

.stat-value {
  font-size: 20px;
  font-weight: 700;
  color: #333;
}

.tournament-rules {
  background: #fef3c7;
  padding: 16px;
  border-radius: 14px;
  margin-bottom: 16px;
}

.rules-title {
  margin: 0 0 8px 0;
  font-size: 14px;
  font-weight: 600;
  color: #92400e;
}

.rules-text {
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #78350f;
  line-height: 1.5;
}

.rules-details {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.rule-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #78350f;
}

.btn-leaderboard {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px;
  background: #f8f9fa;
  border: 2px solid #667eea;
  border-radius: 12px;
  color: #667eea;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 16px;
  transition: all 0.2s ease;
}

.btn-leaderboard:hover {
  background: #667eea;
  color: white;
}

.leaderboard {
  background: #f8f9fa;
  border-radius: 14px;
  padding: 16px;
  margin-bottom: 16px;
}

.leaderboard-title {
  margin: 0 0 12px 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.leaderboard-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.leaderboard-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  background: white;
  border-radius: 10px;
}

.leaderboard-item.is-player {
  background: linear-gradient(135deg, #667eea20, #764ba220);
  border: 1px solid #667eea;
}

.rank {
  width: 40px;
  font-weight: 700;
  font-size: 16px;
}

.player-name {
  flex: 1;
  font-size: 14px;
  color: #333;
}

.player-score {
  font-weight: 600;
  color: #667eea;
}

.btn-end-tournament {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #f5576c, #f093fb);
  border: none;
  border-radius: 12px;
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-end-tournament:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(245, 87, 108, 0.4);
}

.tournament-detail {
  flex: 1;
  overflow-y: auto;
}

.detail-header {
  padding: 40px;
  text-align: center;
  color: white;
}

.detail-icon {
  margin-bottom: 12px;
}

.detail-name {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
}

.detail-content {
  padding: 24px;
}

.detail-description {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
}

.detail-stats {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.detail-stat {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background: #f8f9fa;
  border-radius: 10px;
  color: #555;
}

.prize-distribution {
  background: #fef3c7;
  padding: 16px;
  border-radius: 14px;
  margin-bottom: 24px;
}

.prize-title {
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: #92400e;
}

.prize-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.prize-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 12px;
  background: white;
  border-radius: 8px;
}

.prize-rank {
  font-weight: 600;
  color: #555;
}

.prize-amount {
  font-weight: 600;
  color: #d97706;
}

.btn-start {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #43e97b, #38f9d7);
  border: none;
  border-radius: 12px;
  color: white;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-start:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(67, 233, 123, 0.4);
}

.tournament-list {
  padding: 24px;
  overflow-y: auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.tournament-card {
  background: #f8f9fa;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tournament-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
}

.card-header {
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.card-body {
  padding: 16px;
}

.card-title {
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.card-desc {
  margin: 0 0 12px 0;
  font-size: 12px;
  color: #888;
  line-height: 1.4;
}

.card-meta {
  display: flex;
  gap: 12px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #666;
}
</style>
