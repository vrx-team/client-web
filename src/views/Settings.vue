<template>
  <div class="settings">
    <div class="header">
      <h1>{{ t('settings.title') }}</h1>
    </div>
    <div class="settings-container">
      <div class="settings-section">
        <h2>{{ t('settings.general') }}</h2>
        <div class="setting-item">
          <label>{{ t('settings.language') }}</label>
          <select v-model="language" class="setting-select">
            <option value="en">English</option>
            <option value="ja">日本語</option>
            <option value="ko">한국어</option>
          </select>
        </div>
        <div class="setting-item">
          <label>{{ t('settings.theme') }}</label>
          <select v-model="theme" class="setting-select">
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </div>
      </div>

      <div class="settings-section">
        <h2>{{ t('settings.connection') }}</h2>
        <div class="setting-item">
          <label>{{ t('settings.serverUrl') }}</label>
          <input v-model="serverUrl" type="text" class="setting-input" />
        </div>
        <div class="setting-item">
          <label>{{ t('settings.autoConnect') }}</label>
          <input v-model="autoConnect" type="checkbox" class="setting-checkbox" />
        </div>
      </div>

      <div class="settings-actions">
        <button @click="saveSettings" class="btn-primary">
          {{ t('settings.save') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const language = ref('en');
const theme = ref('dark');
const serverUrl = ref('http://localhost:3000');
const autoConnect = ref(true);

function saveSettings() {
  alert('Settings saved!');
}
</script>

<style lang="scss" scoped>
.settings {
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

.settings-container {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 0.75rem;
  padding: 2rem;
}

.settings-section {
  margin-bottom: 2rem;

  h2 {
    font-size: 1.25rem;
    margin-bottom: 1rem;
    color: #667eea;
  }
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: #222;
  border: 1px solid #2a2a2a;
  border-radius: 0.5rem;
  margin-bottom: 0.75rem;

  label {
    font-weight: 500;
  }
}

.setting-input,
.setting-select {
  padding: 0.5rem;
  background: #333;
  border: 1px solid #444;
  border-radius: 0.25rem;
  color: white;
  min-width: 200px;
}

.setting-checkbox {
  width: 20px;
  height: 20px;
}

.settings-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 2rem;
}

.btn-primary {
  padding: 0.75rem 2rem;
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
</style>
