<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia'
import { Package } from 'lucide-vue-next'

const gameStore = useGameStore()
const { equipment, selectedBaitId } = storeToRefs(gameStore)

const baits = computed(() => equipment.value.baits)

const selectBait = (baitId: string) => {
  gameStore.selectBait(baitId)
}
</script>

<template>
  <div class="bait-panel">
    <div class="panel-header">
      <Package :size="18" />
      <span>鱼饵</span>
    </div>
    <div class="bait-list">
      <div
        v-for="bait in baits"
        :key="bait.id"
        class="bait-item"
        :class="{ selected: bait.id === selectedBaitId, disabled: bait.count <= 0 }"
        @click="selectBait(bait.id)"
      >
        <div class="bait-icon">{{ bait.icon }}</div>
        <div class="bait-info">
          <div class="bait-name">{{ bait.name }}</div>
          <div class="bait-count">x{{ bait.count }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bait-panel {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  min-width: 160px;
}

.panel-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
}

.bait-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.bait-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #f8f9fa;
}

.bait-item:hover {
  background: #e9ecef;
  transform: translateX(2px);
}

.bait-item.selected {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

.bait-item.selected .bait-name,
.bait-item.selected .bait-count {
  color: white;
}

.bait-item.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.bait-item.disabled:hover {
  transform: none;
  background: #f8f9fa;
}

.bait-icon {
  font-size: 24px;
}

.bait-info {
  flex: 1;
}

.bait-name {
  font-size: 13px;
  font-weight: 500;
  color: #333;
}

.bait-count {
  font-size: 11px;
  color: #888;
}
</style>
