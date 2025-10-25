<template>
  <div class="home">
    <div class="header">
      <h1>{{ t('home.welcome') }}</h1>
      <p class="subtitle">{{ t('home.subtitle') }}</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">👥</div>
        <div class="stat-value">{{ stats.friends }}</div>
        <div class="stat-label">{{ t('home.stats.friends') }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🌍</div>
        <div class="stat-value">{{ stats.worlds }}</div>
        <div class="stat-label">{{ t('home.stats.worlds') }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🎭</div>
        <div class="stat-value">{{ stats.avatars }}</div>
        <div class="stat-label">{{ t('home.stats.avatars') }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">⏱️</div>
        <div class="stat-value">{{ stats.playtime }}h</div>
        <div class="stat-label">{{ t('home.stats.playtime') }}</div>
      </div>
    </div>

    <div class="recent-activity">
      <h2>{{ t('home.recentActivity') }}</h2>
      <div v-if="events.length === 0" class="empty-state">
        {{ t('home.noActivity') }}
      </div>
      <div v-else class="activity-list">
        <div v-for="event in events" :key="event.timestamp" class="activity-item">
          <span class="activity-icon">{{ getEventIcon(event.type) }}</span>
          <div class="activity-content">
            <span class="activity-text">{{ formatEvent(event) }}</span>
            <span class="activity-time">{{ formatTime(event.timestamp) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { useSocketStore } from '@/stores/socket';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

const { t } = useI18n();
const socketStore = useSocketStore();

const stats = ref({
  friends: 0,
  worlds: 0,
  avatars: 0,
  playtime: 0,
});

const events = computed(() => socketStore.events.slice().reverse().slice(0, 20));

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
  if (event.type === 'player_joined') {
    return `${event.data.username} joined`;
  } else if (event.type === 'player_left') {
    return `${event.data.username} left`;
  } else if (event.type === 'location_change') {
    return `Entered ${event.data.location}`;
  }
  return JSON.stringify(event.data);
}

function formatTime(timestamp: string): string {
  return dayjs(timestamp).fromNow();
}

onMounted(async () => {
  // TODO: Fetch real stats from API
  stats.value = {
    friends: 42,
    worlds: 128,
    avatars: 56,
    playtime: 234,
  };
});
</script>

<style lang="scss" scoped>
.home {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.header {
  margin-bottom: 2rem;

  h1 {
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }

  .subtitle {
    color: #aaa;
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 0.75rem;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.2s;

  &:hover {
    border-color: #667eea;
    transform: translateY(-2px);
  }

  .stat-icon {
    font-size: 2.5rem;
    margin-bottom: 0.75rem;
  }

  .stat-value {
    font-size: 2rem;
    font-weight: 700;
    color: #667eea;
    margin-bottom: 0.25rem;
  }

  .stat-label {
    color: #aaa;
    font-size: 0.9rem;
  }
}

.recent-activity {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 0.75rem;
  padding: 1.5rem;

  h2 {
    font-size: 1.25rem;
    margin-bottom: 1rem;
  }
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.activity-item {
  display: flex;
  align-items: center;
  padding: 0.75rem;
  background: #222;
  border-radius: 0.5rem;
  transition: background 0.2s;

  &:hover {
    background: #2a2a2a;
  }

  .activity-icon {
    font-size: 1.5rem;
    margin-right: 1rem;
  }

  .activity-content {
    flex: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .activity-text {
      color: #fff;
    }

    .activity-time {
      color: #666;
      font-size: 0.85rem;
    }
  }
}
</style>
