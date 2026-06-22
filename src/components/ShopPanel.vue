<script setup lang="ts">
import { ref, computed } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import { ShoppingCart, X, Pickaxe, Fish, Radio, Home, Flame, Anchor, Worm } from 'lucide-vue-next'
import { DRILLS, RODS, LINES, SONARS, TENTS, HEATERS, BAITS } from '@/data/equipment'
import type { Equipment, Drill as DrillType, Rod, FishingLine, Sonar, Tent as TentType, Heater, Bait } from '@/types/game'

const emit = defineEmits<{
  close: []
}>()

const gameStore = useGameStore()
const { player, equipment } = storeToRefs(gameStore)

const activeTab = ref<string>('drills')

const tabs = [
  { id: 'drills', name: '钻冰机', icon: Pickaxe },
  { id: 'rods', name: '鱼竿', icon: Fish },
  { id: 'lines', name: '鱼线', icon: Anchor },
  { id: 'sonars', name: '鱼探仪', icon: Radio },
  { id: 'tents', name: '帐篷', icon: Home },
  { id: 'heaters', name: '加热器', icon: Flame },
  { id: 'baits', name: '鱼饵', icon: Worm }
]

const currentItems = computed(() => {
  switch (activeTab.value) {
    case 'drills': return DRILLS
    case 'rods': return RODS
    case 'lines': return LINES
    case 'sonars': return SONARS
    case 'tents': return TENTS
    case 'heaters': return HEATERS
    case 'baits': return BAITS
    default: return []
  }
})

const isOwned = (item: Equipment): boolean => {
  return equipment.value.owned.some(owned => owned.id === item.id)
}

const isEquipped = (item: Equipment): boolean => {
  const slot = activeTab.value === 'drills' ? 'drill' :
               activeTab.value === 'rods' ? 'rod' :
               activeTab.value === 'lines' ? 'line' :
               activeTab.value === 'sonars' ? 'sonar' :
               activeTab.value === 'tents' ? 'tent' :
               activeTab.value === 'heaters' ? 'heater' : null
  
  if (!slot) return false
  return equipment.value[slot]?.id === item.id
}

const canAfford = (item: Equipment): boolean => {
  return player.value.money >= item.price
}

const handleItemClick = (item: Equipment) => {
  if (activeTab.value === 'baits') {
    if (canAfford(item)) {
      gameStore.buyItem(item, item.price)
    }
    return
  }

  if (isOwned(item)) {
    gameStore.equipItem(item)
  } else if (canAfford(item)) {
    if (gameStore.buyItem(item, item.price)) {
      gameStore.equipItem(item)
    }
  }
}

const getItemStats = (item: Equipment): { label: string; value: string }[] => {
  const stats: { label: string; value: string }[] = []
  
  if ('drillSpeed' in item) {
    stats.push({ label: '钻孔速度', value: `${(item as DrillType).drillSpeed}x` })
  }
  if ('maxTension' in item) {
    stats.push({ label: '最大张力', value: `${(item as Rod).maxTension}%` })
  }
  if ('reelSpeed' in item) {
    stats.push({ label: '收线速度', value: `${(item as Rod).reelSpeed}x` })
  }
  if ('sensitivity' in item) {
    stats.push({ label: '灵敏度', value: `${(item as Rod).sensitivity}x` })
  }
  if ('strength' in item) {
    stats.push({ label: '强度', value: `${(item as FishingLine).strength}x` })
  }
  if ('stretch' in item) {
    stats.push({ label: '延展性', value: `${(item as FishingLine).stretch}x` })
  }
  if ('range' in item) {
    stats.push({ label: '探测范围', value: `${(item as Sonar).range}m` })
  }
  if ('accuracy' in item) {
    stats.push({ label: '精度', value: `${(item as Sonar).accuracy}%` })
  }
  if ('warmupRate' in item) {
    stats.push({ label: '取暖速度', value: `${(item as TentType).warmupRate}x` })
  }
  if ('coldProtection' in item) {
    stats.push({ label: '抗寒', value: `${((item as TentType).coldProtection * 100).toFixed(0)}%` })
  }
  if ('warmupBonus' in item) {
    stats.push({ label: '取暖加成', value: `${(item as Heater).warmupBonus}x` })
  }
  if ('fuel' in item) {
    stats.push({ label: '燃料', value: `${(item as Heater).fuel}s` })
  }
  if ('biteSpeedBonus' in item) {
    stats.push({ label: '咬钩速度', value: `+${((item as Bait).biteSpeedBonus * 100).toFixed(0)}%` })
  }
  if ('rareFishBonus' in item) {
    stats.push({ label: '稀有鱼加成', value: `+${((item as Bait).rareFishBonus * 100).toFixed(0)}%` })
  }
  if ('depthBonus' in item) {
    stats.push({ label: '深度加成', value: `+${(item as Bait).depthBonus}m` })
  }
  
  return stats
}

const getRarityColor = (rarity: string): string => {
  const colors: Record<string, string> = {
    common: 'bg-gray-500',
    uncommon: 'bg-green-500',
    rare: 'bg-blue-500',
    epic: 'bg-purple-500',
    legendary: 'bg-yellow-500',
    mythic: 'bg-red-500'
  }
  return colors[rarity] || colors.common
}

const getRarityText = (rarity: string): string => {
  const texts: Record<string, string> = {
    common: '普通',
    uncommon: '稀有',
    rare: '珍稀',
    epic: '史诗',
    legendary: '传说',
    mythic: '神话'
  }
  return texts[rarity] || texts.common
}
</script>

<template>
  <div class="shop-overlay" @click.self="emit('close')">
    <div class="shop-panel">
      <div class="shop-header">
        <h2 class="shop-title">
          <ShoppingCart :size="24" />
          <span>渔具商店</span>
        </h2>
        <div class="player-money">💰 {{ player.money }}</div>
        <button class="close-btn" @click="emit('close')">
          <X :size="20" />
        </button>
      </div>

      <div class="shop-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="tab-btn"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          <component :is="tab.icon" :size="18" />
          <span>{{ tab.name }}</span>
        </button>
      </div>

      <div class="shop-items">
        <div
          v-for="item in currentItems"
          :key="item.id"
          class="item-card"
          :class="{
            owned: isOwned(item),
            equipped: isEquipped(item),
            unaffordable: !isOwned(item) && !canAfford(item)
          }"
          @click="handleItemClick(item)"
        >
          <div class="item-icon" :style="{ background: item.color }">
            <component :is="tabs.find(t => t.id === activeTab)?.icon" :size="32" />
          </div>
          
          <div class="item-info">
            <div class="item-header">
              <h3 class="item-name">{{ item.name }}</h3>
              <span class="item-rarity" :class="getRarityColor(item.rarity)">
                {{ getRarityText(item.rarity) }}
              </span>
            </div>
            
            <p class="item-description">{{ item.description }}</p>
            
            <div class="item-stats">
              <div v-for="stat in getItemStats(item)" :key="stat.label" class="stat">
                <span class="stat-label">{{ stat.label }}</span>
                <span class="stat-value">{{ stat.value }}</span>
              </div>
            </div>
          </div>
          
          <div class="item-action">
            <div v-if="isEquipped(item)" class="equipped-badge">已装备</div>
            <div v-else-if="isOwned(item)" class="owned-badge">点击装备</div>
            <div v-else class="price" :class="{ unaffordable: !canAfford(item) }">
              💰 {{ item.price }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.shop-overlay {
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

.shop-panel {
  background: white;
  border-radius: 20px;
  width: 90%;
  max-width: 900px;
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

.shop-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

.shop-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  flex: 1;
}

.player-money {
  background: rgba(255, 255, 255, 0.2);
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 600;
  font-size: 16px;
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
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.shop-tabs {
  display: flex;
  gap: 4px;
  padding: 12px 16px;
  background: #f8f9fa;
  border-bottom: 1px solid #eee;
  overflow-x: auto;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  border: none;
  background: transparent;
  border-radius: 10px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #666;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  background: #e9ecef;
  color: #333;
}

.tab-btn.active {
  background: #667eea;
  color: white;
}

.shop-items {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.item-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
}

.item-card:hover:not(.unaffordable) {
  background: #e9ecef;
  transform: translateX(4px);
}

.item-card.equipped {
  border-color: #43e97b;
  background: rgba(67, 233, 123, 0.1);
}

.item-card.unaffordable {
  opacity: 0.5;
  cursor: not-allowed;
}

.item-icon {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}

.item-name {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.item-rarity {
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 600;
  color: white;
}

.item-description {
  margin: 0 0 8px 0;
  font-size: 12px;
  color: #888;
  line-height: 1.4;
}

.item-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.stat {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  background: white;
  padding: 4px 8px;
  border-radius: 8px;
}

.stat-label {
  color: #888;
}

.stat-value {
  color: #667eea;
  font-weight: 600;
}

.item-action {
  flex-shrink: 0;
  min-width: 80px;
  text-align: center;
}

.equipped-badge {
  background: #43e97b;
  color: white;
  padding: 6px 12px;
  border-radius: 15px;
  font-size: 12px;
  font-weight: 600;
}

.owned-badge {
  background: #667eea;
  color: white;
  padding: 6px 12px;
  border-radius: 15px;
  font-size: 12px;
  font-weight: 600;
}

.price {
  font-size: 16px;
  font-weight: 700;
  color: #f59e0b;
}

.price.unaffordable {
  color: #ef4444;
  text-decoration: line-through;
}
</style>
