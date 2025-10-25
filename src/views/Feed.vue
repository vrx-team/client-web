<template>
  <div class="feed">
    <div class="header">
      <h1>{{ t('feed.title') }}</h1>
    </div>

    <div class="feed-container">
      <div v-if="events.length === 0" class="empty-state">
        <div class="empty-icon">📭</div>
        <p>{{ t('feed.empty') }}</p>
      </div>
      <div v-else class="event-list">
        <div v-for="event in events" :key="event.timestamp" class="event-card">
          <div class="event-header">
            <span class="event-game">{{ event.game }}</span>
            <span class="event-time">{{ formatTime(event.timestamp) }}</span>
          </div>
          <div class="event-body">
            <span class="event-icon">{{ getEventIcon(event.type) }}</span>
            <div class="event-content">
              <div class="event-type">{{ event.type }}</div>
              <div class="event-data">{{ formatEvent(event) }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useSocketStore } from '@/stores/socket';
import dayjs from 'dayjs';

const { t } = useI18n();
const socketStore = useSocketStore();

const events = computed(() => socketStore.events.slice().reverse());

function getEventIcon(type: string): string {
  const icons: Record<string, string> = {
    player_joined: '👋',
    player_left: '🚪',
    location_change: '🌍',
    joining_room: '🚀',
    joined_room: '✅',
  };
  return icons[type] || '📌';
}

function formatEvent(event: any): string {
  return JSON.stringify(event.data, null, 2);
}

function formatTime(timestamp: string): string {
  return dayjs(timestamp).format('HH:mm:ss');
}
</script>

<style lang="scss" scoped>
.feed {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.header {
  margin-bottom: 2rem;

  h1 {
    font-size: 2rem;
  }
}

.feed-container {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 0.75rem;
  padding: 1.5rem;
  min-height: 400px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem;
  color: #666;

  .empty-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
  }
}

.event-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.event-card {
  background: #222;
  border: 1px solid #2a2a2a;
  border-radius: 0.5rem;
  padding: 1rem;
  transition: all 0.2s;

  &:hover {
    border-color: #667eea;
    transform: translateX(4px);
  }
}

.event-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;

  .event-game {
    background: #667eea;
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 0.25rem;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
  }

  .event-time {
    color: #666;
    font-size: 0.85rem;
  }
}

.event-body {
  display: flex;
  align-items: flex-start;
  gap: 1rem;

  .event-icon {
    font-size: 2rem;
  }

  .event-content {
    flex: 1;

    .event-type {
      font-weight: 600;
      color: #fff;
      margin-bottom: 0.5rem;
    }

    .event-data {
      font-family: 'Courier New', monospace;
      font-size: 0.85rem;
      color: #aaa;
      white-space: pre-wrap;
      background: #1a1a1a;
      padding: 0.5rem;
      border-radius: 0.25rem;
    }
  }
}
</style>
