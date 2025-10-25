<template>
  <div class="worlds">
    <div class="header">
      <h1>{{ t('worlds.title') }}</h1>
    </div>

    <div class="worlds-container">
      <div class="search-bar">
        <input
          v-model="searchQuery"
          type="text"
          :placeholder="t('worlds.search')"
          class="search-input"
        />
      </div>

      <div class="worlds-list">
        <div v-if="filteredWorlds.length === 0" class="empty-state">
          <div class="empty-icon">🌍</div>
          <p>{{ t('worlds.empty') }}</p>
        </div>
        <div v-else class="worlds-grid">
          <div v-for="world in filteredWorlds" :key="world.id" class="world-card">
            <div class="world-thumbnail">
              <img v-if="world.thumbnail_url" :src="world.thumbnail_url" :alt="world.name" />
              <div v-else class="thumbnail-placeholder">🌍</div>
            </div>
            <div class="world-info">
              <div class="world-name">{{ world.name }}</div>
              <div class="world-author">by {{ world.author_name || 'Unknown' }}</div>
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

const worlds = ref<any[]>([]);
const searchQuery = ref('');

const filteredWorlds = computed(() => {
  if (!searchQuery.value) return worlds.value;
  return worlds.value.filter((w) =>
    w.name?.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

async function fetchWorlds() {
  try {
    const response = await axios.get('/api/worlds');
    if (response.data.success) {
      worlds.value = response.data.data;
    }
  } catch (error) {
    console.error('Failed to fetch worlds:', error);
  }
}

onMounted(() => {
  fetchWorlds();
});
</script>

<style lang="scss" scoped>
.worlds {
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

.worlds-container {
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

.worlds-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.world-card {
  background: #222;
  border: 1px solid #2a2a2a;
  border-radius: 0.5rem;
  overflow: hidden;
  transition: all 0.2s;
  cursor: pointer;

  &:hover {
    border-color: #667eea;
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
  }
}

.world-thumbnail {
  width: 100%;
  height: 180px;
  background: #333;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .thumbnail-placeholder {
    font-size: 3rem;
  }
}

.world-info {
  padding: 1rem;

  .world-name {
    font-weight: 600;
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
  }

  .world-author {
    font-size: 0.85rem;
    color: #666;
  }
}
</style>
