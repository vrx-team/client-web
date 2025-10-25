<template>
  <div class="plugins">
    <div class="header">
      <h1>{{ t('plugins.title') }}</h1>
    </div>
    <div class="plugins-container">
      <div v-if="plugins.length === 0" class="empty-state">
        <div class="empty-icon">🧩</div>
        <p>{{ t('plugins.empty') }}</p>
      </div>
      <div v-else class="plugins-list">
        <div v-for="plugin in plugins" :key="plugin.id" class="plugin-card">
          <div class="plugin-info">
            <div class="plugin-name">{{ plugin.name }}</div>
            <div class="plugin-version">v{{ plugin.version }}</div>
          </div>
          <div class="plugin-actions">
            <button
              @click="togglePlugin(plugin)"
              class="plugin-toggle"
              :class="{ enabled: plugin.enabled }"
            >
              {{ plugin.enabled ? t('plugins.disable') : t('plugins.enable') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import axios from 'axios';

const { t } = useI18n();

const plugins = ref<any[]>([]);

async function fetchPlugins() {
  try {
    const response = await axios.get('/api/plugins');
    if (response.data.success) {
      plugins.value = response.data.data;
    }
  } catch (error) {
    console.error('Failed to fetch plugins:', error);
  }
}

async function togglePlugin(plugin: any) {
  try {
    const endpoint = plugin.enabled ? 'disable' : 'enable';
    await axios.put(`/api/plugins/${plugin.id}/${endpoint}`);
    plugin.enabled = !plugin.enabled;
  } catch (error) {
    console.error('Failed to toggle plugin:', error);
  }
}

onMounted(() => {
  fetchPlugins();
});
</script>

<style lang="scss" scoped>
.plugins {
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

.plugins-container {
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

.plugins-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.plugin-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: #222;
  border: 1px solid #2a2a2a;
  border-radius: 0.5rem;
  transition: all 0.2s;

  &:hover {
    border-color: #667eea;
  }
}

.plugin-info {
  .plugin-name {
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 0.25rem;
  }

  .plugin-version {
    font-size: 0.85rem;
    color: #666;
  }
}

.plugin-toggle {
  padding: 0.5rem 1.5rem;
  background: #333;
  border: 1px solid #444;
  border-radius: 0.5rem;
  color: white;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #444;
  }

  &.enabled {
    background: #667eea;
    border-color: #667eea;

    &:hover {
      background: #5568d3;
    }
  }
}
</style>
