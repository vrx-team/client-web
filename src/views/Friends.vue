<template>
  <div class="friends">
    <div class="header">
      <h1>{{ t('friends.title') }}</h1>
      <button class="btn-primary" @click="refreshFriends">
        <span class="icon">🔄</span>
        {{ t('friends.refresh') }}
      </button>
    </div>

    <div class="friends-container">
      <div class="search-bar">
        <input
          v-model="searchQuery"
          type="text"
          :placeholder="t('friends.search')"
          class="search-input"
        />
      </div>

      <div class="friends-list">
        <div v-if="filteredFriends.length === 0" class="empty-state">
          <div class="empty-icon">👥</div>
          <p>{{ t('friends.empty') }}</p>
        </div>
        <div v-else class="friends-grid">
          <div v-for="friend in filteredFriends" :key="friend.id" class="friend-card">
            <div class="friend-avatar">
              <img v-if="friend.avatar_thumbnail_url" :src="friend.avatar_thumbnail_url" :alt="friend.username" />
              <div v-else class="avatar-placeholder">?</div>
            </div>
            <div class="friend-info">
              <div class="friend-name">{{ friend.display_name || friend.username }}</div>
              <div class="friend-status">{{ friend.status || 'offline' }}</div>
              <div v-if="friend.sourceAccounts" class="account-badges">
                <span
                  v-for="source in friend.sourceAccounts"
                  :key="source.accountId"
                  class="account-badge"
                  :class="source.game"
                  :title="`${source.game} - ${source.username}`"
                >
                  {{ getGameIcon(source.game) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import axios from 'axios';

const { t } = useI18n();

const friends = ref<any[]>([]);
const searchQuery = ref('');

const filteredFriends = computed(() => {
  if (!searchQuery.value) return friends.value;
  return friends.value.filter((f) =>
    (f.username?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
     f.display_name?.toLowerCase().includes(searchQuery.value.toLowerCase()))
  );
});

function getGameIcon(game: string): string {
  const icons: Record<string, string> = {
    vrchat: '🎮',
    chillout: '❄️',
  };
  return icons[game] || '🎲';
}

async function refreshFriends() {
  try {
    // Try to get merged friends first
    const mergedResponse = await axios.get('/api/accounts/merge/friends').catch(() => null);
    
    if (mergedResponse && mergedResponse.data.success) {
      friends.value = mergedResponse.data.data;
    } else {
      // Fallback to regular users
      const response = await axios.get('/api/users');
      if (response.data.success) {
        friends.value = response.data.data.filter((u: any) => u.is_friend);
      }
    }
  } catch (error) {
    console.error('Failed to fetch friends:', error);
  }
}

onMounted(() => {
  refreshFriends();
});
</script>

<style lang="scss" scoped>
.friends {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;

  h1 {
    font-size: 2rem;
  }
}

.btn-primary {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #667eea;
  border: none;
  border-radius: 0.5rem;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #5568d3;
    transform: translateY(-2px);
  }
}

.friends-container {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 0.75rem;
  padding: 1.5rem;
}

.search-bar {
  margin-bottom: 1.5rem;

  .search-input {
    width: 100%;
    padding: 0.75rem 1rem;
    background: #222;
    border: 1px solid #2a2a2a;
    border-radius: 0.5rem;
    color: white;
    font-size: 1rem;

    &:focus {
      outline: none;
      border-color: #667eea;
    }
  }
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

.friends-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
}

.friend-card {
  display: flex;
  align-items: center;
  padding: 1rem;
  background: #222;
  border: 1px solid #2a2a2a;
  border-radius: 0.5rem;
  transition: all 0.2s;

  &:hover {
    border-color: #667eea;
    transform: translateY(-2px);
  }
}

.friend-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  margin-right: 1rem;
  overflow: hidden;
  background: #333;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .avatar-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    color: #666;
  }
}

.friend-info {
  flex: 1;

  .friend-name {
    font-weight: 600;
    margin-bottom: 0.25rem;
  }

  .friend-status {
    font-size: 0.85rem;
    color: #666;
    margin-bottom: 0.25rem;
  }

  .account-badges {
    display: flex;
    gap: 0.25rem;
    margin-top: 0.25rem;

    .account-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      font-size: 0.75rem;
      cursor: help;

      &.vrchat {
        background: #667eea;
      }

      &.chillout {
        background: #f59e0b;
      }
    }
  }
}
</style>
